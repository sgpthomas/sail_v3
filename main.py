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


def is_valid_angle(angle: float, constraint: float = 45) -> bool:
    """Check if angle aligns with 45° or 90° constraint."""
    angle = angle % 180
    if constraint == 45:
        valid_angles = [0, 45, 90, 135]
        return any(abs(angle - valid) < 1.0 for valid in valid_angles)
    elif constraint == 90:
        valid_angles = [0, 90]
        return any(abs(angle - valid) < 1.0 for valid in valid_angles)
    return False


def angle_to_target(start: Vector2, end: Vector2) -> float:
    """Calculate angle from start to end point (0° = right, 90° = up)."""
    dy = -(end.y - start.y)
    dx = end.x - start.x
    return math.degrees(math.atan2(dy, dx))


def route_between_targets(
    start: Vector2,
    end: Vector2,
    angle_constraint: float = 45,
    min_bend: float = 5000000.0,
    diagonal_first: bool = True
) -> List[Vector2]:
    """
    Generate path between two points using 45°/90° angles.
    
    Args:
        diagonal_first: If True, do diagonal then horizontal/vertical.
                       If False, do horizontal/vertical then diagonal.
    """
    path = [start]
    
    dx = end.x - start.x
    dy = end.y - start.y
    
    # Direct line cases
    if abs(dy) < 1.0:  # Horizontal
        path.append(end)
        return path
    
    if abs(dx) < 1.0:  # Vertical
        path.append(end)
        return path
    
    if abs(abs(dx) - abs(dy)) < 2.0:  # Perfect 45° diagonal
        path.append(end)
        return path
    
    dir_x = 1 if dx > 0 else -1
    dir_y = 1 if dy > 0 else -1
    diagonal = min(abs(dx), abs(dy))
    
    if diagonal_first:
        # Diagonal first, then horizontal/vertical
        bend = Vector2.from_xy(
            int(start.x + diagonal * dir_x),
            int(start.y + diagonal * dir_y)
        )
    else:
        # Horizontal/vertical first, then diagonal
        if abs(dx) > abs(dy):
            # More horizontal: go horizontal first
            horizontal_dist = abs(dx) - abs(dy)
            bend = Vector2.from_xy(
                int(start.x + horizontal_dist * dir_x),
                int(start.y)
            )
        else:
            # More vertical: go vertical first
            vertical_dist = abs(dy) - abs(dx)
            bend = Vector2.from_xy(
                int(start.x),
                int(start.y + vertical_dist * dir_y)
            )
    
    path.append(bend)
    path.append(end)
    return path


def merge_collinear_points(points: List[Vector2]) -> List[Vector2]:
    """Remove intermediate points that lie on the same line."""
    if len(points) < 3:
        return points
    
    result = [points[0]]
    
    for i in range(1, len(points) - 1):
        prev = result[-1]
        curr = points[i]
        next_pt = points[i + 1]
        
        dx1 = curr.x - prev.x
        dy1 = curr.y - prev.y
        dx2 = next_pt.x - curr.x
        dy2 = next_pt.y - curr.y
        
        cross = dx1 * dy2 - dy1 * dx2
        
        if abs(cross) > 1.0:
            result.append(curr)
    
    result.append(points[-1])
    return result


def deseialize_waypoints(
    waypoint_data: dict,
    routing_rules: dict
) -> List[Track]:
    """Generate routes from sparse waypoint definition."""
    waypoints = waypoint_data["waypoints"]
    angle = routing_rules.get("angle", 45)
    layer_str = routing_rules.get("layer", "BL_F_Cu")
    width = routing_rules.get("width", 2.5)
    min_bend_mm = routing_rules.get("min_bend_distance", 50.0)
    net_name = routing_rules.get("net")
    
    layer_enum = BoardLayer.BL_F_Cu if layer_str == "BL_F_Cu" else BoardLayer.BL_B_Cu
    min_bend = int(min_bend_mm * MM)
    
    full_points = []
    
    for i in range(len(waypoints) - 1):
        start = Vector2.from_xy(int(waypoints[i][0] * MM), int(waypoints[i][1] * MM))
        end = Vector2.from_xy(int(waypoints[i+1][0] * MM), int(waypoints[i+1][1] * MM))
        
        # Determine optimal routing strategy based on Y direction changes
        # If going toward a Y-extreme waypoint, use diagonal_first=True to end with horizontal
        # If leaving a Y-extreme waypoint, use diagonal_first=False to start with horizontal
        diagonal_first = True
        if i > 0:
            prev_y = waypoints[i-1][1]
            curr_y = waypoints[i][1]
            next_y = waypoints[i+1][1]
            # Check if current waypoint is a Y-extreme (peak or valley)
            is_peak = curr_y >= prev_y and curr_y >= next_y
            is_valley = curr_y <= prev_y and curr_y <= next_y
            if is_peak or is_valley:
                # We're leaving an extreme - start with horizontal to merge with incoming
                diagonal_first = False
        
        segment_path = route_between_targets(start, end, angle, min_bend, diagonal_first)
        if i == 0:
            full_points.extend(segment_path)
        else:
            full_points.extend(segment_path[1:])
    
    full_points = merge_collinear_points(full_points)
    
    tracks = []
    for idx in range(len(full_points) - 1):
        p1 = full_points[idx]
        p2 = full_points[idx + 1]
        
        track = Track()
        track.start = p1
        track.end = p2
        track.width = int(width * MM)
        track.layer = layer_enum
        
        if net_name is not None:
            net = Net()
            net.name = net_name
            track.net = net
        
        tracks.append(track)
    
    return tracks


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

    if offset is None:
        offset = Vector2.from_xy(0, 0)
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
                for d in desc:
                    if "waypoints" in d and "routing_rules" in d:
                        self.routes[path_name] += [deseialize_waypoints(d, d["routing_rules"])]
                    elif "points" in d:
                        self.routes[path_name] += [deseialize_path(d)]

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
