from fastapi import FastAPI, Body
from collections import defaultdict, deque

app = FastAPI()

@app.get("/")
def root():
    return {"Ping": "Pong"}

@app.post("/pipelines/parse")
async def parse_pipeline(payload: dict = Body(...)):
    nodes = payload.get("nodes", [])
    edges = payload.get("edges", [])

    num_nodes = len(nodes)
    num_edges = len(edges)

    graph = defaultdict(list)
    indegree = {n["id"]: 0 for n in nodes}

    for e in edges:
        source = e.get("source")
        target = e.get("target")
        if source and target:
            graph[source].append(target)
            indegree[target] = indegree.get(target, 0) + 1

    # Kahn's algorithm
    q = deque([nid for nid in indegree if indegree[nid] == 0])
    visited = 0
    while q:
        node = q.popleft()
        visited += 1
        for nei in graph[node]:
            indegree[nei] -= 1
            if indegree[nei] == 0:
                q.append(nei)

    is_dag = visited == num_nodes

    return {
        "num_nodes": num_nodes,
        "num_edges": num_edges,
        "is_dag": is_dag,
    }