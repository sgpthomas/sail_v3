from kipy import KiCad
from kipy.board_types import Track, BoardLayer, FootprintInstance, Pad, Net
from kipy.proto.common.types import KiCadObjectType
from kipy.geometry import Vector2
from typing import List
import tomllib
from pathlib import Path
import itertools
import math
from collections import defaultdict


MM = 100_000


def clear_all_tracks(board):
    """Remove all tracks (traces and arcs) from the board."""
    tracks = board.get_items(types=[KiCadObjectType.KOT_PCB_TRACE, KiCadObjectType.KOT_PCB_ARC])
    if tracks:
        print(f"Removing {len(tracks)} tracks...")
        board.remove_items(tracks)
    else:
        print("No tracks to remove.")


def main():
    try:
        kicad = KiCad()
        print(f"Connected to KiCad {kicad.get_version()}")
        board = kicad.get_board()
    except BaseException as e:
        print(f"Not connectd to KiCad: {e}")

    config = Config("tracks.toml")
    print(config)

    sel = board.get_selection()
    if len(sel) != 0:
        serialize_selection(sel)
    else:
        commit = board.begin_commit()
        clear_all_tracks(board)
        config.apply(board)
        board.push_commit(commit, "KB Routes")


def serialize_selection(things):
    if all([isinstance(thing, Pad) for thing in things]):
        for thing in things:
            pos = thing.position
            print("[[apply]]")
            print("route = \"TODO\"")
            print(f"at = [{pos.x / MM}, {pos.y / MM}]")
            print(f"net = \"{thing.net.name}\"")
        return

    if all([isinstance(thing, FootprintInstance) for thing in things]):
        for thing in things:
            pos = thing.position
            print("[[apply]]")
            print("route = \"TODO\"")
            print(f"at = [{pos.x / MM}, {pos.y / MM}]")
            # print(f"net = \"{thing.net.name}\"")
        return

    # fall back to handling routes
    tracks = []
    offset = None
    for thing in things:
        if isinstance(thing, Track):
            tracks.append(thing)
        elif isinstance(thing, FootprintInstance):
            offset = thing.position

    serialize_tracks(tracks, offset=offset)


def pop_default(lst, index, default=None):
    return lst.pop(index) if len(lst) != 0 else default


def serialize_tracks(tracks: List[Track], offset: Vector2):
    # start = pad.position
    worklist = tracks.copy()
    # if offset is None:
    #     offset = pad.position
    # offsets = []
    path = []
    times_around = 0
    while (tr := pop_default(worklist, 0)) is not None:
        if times_around > len(tracks) ** 2:
            raise RuntimeError("Invalid selection")

        times_around += 1

        if len(path) == 0:
            path.append(tr)
        else:
            # check if we can either prepend or post-pone this path segment
            if path[0].start == tr.end:
                path.insert(0, tr)
            elif path[-1].end == tr.start:
                path.append(tr)
            else:
                worklist.append(tr)

    route = [path[0].start - offset]
    for p in path:
        route.append(p.end - offset)

    print("points = [")
    for v in route:
        print(f"       [{v.x / MM}, {v.y / MM}],")
    print("]")
    if tracks[0].layer == BoardLayer.BL_F_Cu:
        print("layer = \"BL_F_Cu\"")
    elif tracks[0].layer == BoardLayer.BL_B_Cu:
        print("layer = \"BL_B_Cu\"")
    print("width = 2.5")


def normalize_to_pad(pad: Pad, path: List[Track]) -> List[Track]:
    res = []
    for seg in path:
        new_seg = Track()
        new_seg.start = seg.start - pad.position
        new_seg.end = seg.end - pad.position
        new_seg.witdh = seg.width
        new_seg.layer = seg.layer
        new_seg.net = seg.net
        res.append(new_seg)
    return res


def redraw_w_offset(
        start: Vector2,
        path: List[Track],
        net: str | None = None,
        rotation: int | None = None
) -> List[Track]:
    res = []
    for seg in path:
        new_seg = Track()
        new_seg.start = rotate(seg.start, rotation) + start
        new_seg.end = rotate(seg.end, rotation) + start
        new_seg.width = seg.width
        new_seg.layer = seg.layer
        if net is not None:
            new_net = Net()
            new_net.name = net
            new_seg.net = new_net
        else:
            new_seg.net = seg.net
        res.append(new_seg)
    return res


def rotate(vec: Vector2, deg: int | None):
    if deg is None:
        return vec
    else:
        rad = math.radians(deg)
        return Vector2.from_xy(
            int((vec.x * math.cos(rad)) - (vec.y * math.sin(rad))),
            int((vec.x * math.sin(rad)) + (vec.y * math.cos(rad)))
        )


class Config:
    def __init__(self, name: str):
        self.routes = defaultdict(list)
        self.applications = []

        with Path(name).open("rb") as f:
            config = tomllib.load(f)
            for (path_name, desc) in config.get("routes", {}).items():
                self.routes[path_name] += [deseialize_path(d) for d in desc]

            for application in config.get("apply", []):
                self.applications.append(application)

            for name, col in config.get("column", {}).items():
                for idx, row in enumerate(col["rows"]):
                    for apps in col["applications"]:
                        if apps["from"] <= idx and idx < apps.get("to", 1_000):
                            self.applications.append({
                                "at": [col["start"][0], col["start"][1] + (idx * col["distance"])],
                                "col": name,
                                "row": row,
                                "rules": apps.get("rules", "all")
                            })

            for name, row_conf in config.get("row", {}).items():
                self.row_rules[name] = row_conf

    def apply(self, board):
        for app in self.applications:
            if app["rules"] == "all":
                for route_name, rs in self.routes.items():
                    for r in rs:
                        start = Vector2.from_xy(int(app["at"][0] * MM), int(app["at"][1] * MM))
                        net = app["net"] if "net" in app else f"{app['col']}_{app['row']}"
                        new = redraw_w_offset(
                            start,
                            r,
                            net=net
                        )
                        board.create_items(new)
            else:
                for route in app["rules"]:
                    rs = self.routes[route]
                    for r in rs:
                        start = Vector2.from_xy(int(app["at"][0] * MM), int(app["at"][1] * MM))
                        net = app["net"] if "net" in app else f"{app['col']}_{app['row']}"
                        new = redraw_w_offset(
                            start,
                            r,
                            net=net,
                            rotation=app.get("rotation", None)
                        )
                        board.create_items(new)


def deseialize_path(d: dict) -> List[Track]:
    path = []
    for ((ax, ay), (bx, by)) in itertools.pairwise(d["points"]):
        track = Track()
        track.start = Vector2.from_xy(int(ax * MM), int(ay * MM))
        track.end = Vector2.from_xy(int(bx * MM), int(by * MM))
        track.width = int(d.get("width", 2.5) * MM)
        if d["layer"] == "BL_F_Cu":
            track.layer = BoardLayer.BL_F_Cu
        elif d["layer"] == "BL_B_Cu":
            track.layer = BoardLayer.BL_B_Cu

        if "net" in d:
            net = Net()
            net.name = d.get("net")
            track.net = net
        path.append(track)

    return path


if __name__ == "__main__":
    main()
