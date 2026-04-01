# Travel Auto-Planning Platform

**Author:** Ziwei Zhao (`ziwei.zhao@tum.de`)

This repository contains the original frontend codebase for the Travel Auto-Planning Platform, developed in November 2025. The full Git history is preserved to demonstrate authorship and timeline.

---

## Git Commit History

All commits by `ziway <ziwei.zhao@tum.de>` (timezone +0100, CET/Munich):

| Date | Commit | Description | Lines Changed |
|------|--------|-------------|---------------|
| 2025-11-11 08:46 | `1c08384` | Project documentation and README | +1,000 |
| 2025-11-11 09:32 | `4e36e07` | Implement Problem Creation and Admin Review modules | +1,277 |
| 2025-11-13 10:02 | `bdcd8a3` | Add workflow documentation for collaborative development | +406 |
| 2025-11-13 10:12 | `f8579d5` | Merge wangmingxuan branch into zhaoziwei branch | merge |
| 2025-11-13 12:03 | `4b1fd69` | Add dynamic form generation system | +1,110 |
| 2025-11-13 12:36 | `7e8b9f4` | Implement project structure configuration and dynamic detail content forms | +1,280 |
| 2025-11-13 13:35 | `0ab5f9c` | Update README and remove test page | +399 |
| 2025-11-16 12:13 | `f4a3d17` | Final version | +2,671 |

**Total contribution: ~8,100+ lines of code across 8 commits.**

You can verify these timestamps by running:

```bash
git log --all --format=fuller --author="ziway"
```

---

## How to Verify Authorship

### 1. Git Log (commit timestamps and author identity)

```bash
git log --all --format="%H %ai %an <%ae> %s"
```

All commits are authored by `ziway <ziwei.zhao@tum.de>`, with timestamps between **2025-11-11** and **2025-11-16**.

### 2. Raw Commit Objects (tamper-evident)

Each commit object contains a Unix timestamp that is cryptographically linked to the commit hash (SHA-1). This means the timestamp cannot be altered without changing the commit hash.

```bash
# Example: view raw commit data for the final commit
git cat-file -p f4a3d17
```

Output:
```
tree 2824e165ca02e6d9575b2cbf53aa566ea658a927
parent 0ab5f9c3bd2961040782d2ef76a1a5887535d5a0
author ziway <ziwei.zhao@tum.de> 1763291622 +0100
committer ziway <ziwei.zhao@tum.de> 1763291622 +0100

finish
```

The Unix timestamp `1763291622` corresponds to **2025-11-16 12:13:42 CET**.

### 3. Branch Structure

- `main` branch: contains the final merged code
- `zhaoziwei` branch: my personal development branch

---

## File Structure

```
Travel_Platform/
├── index.html                          # Main HTML structure
├── app.js                              # Core application logic (~5,700 lines)
├── styles.css                          # Complete stylesheet (~2,900 lines)
├── project-structure-config.js         # Project configuration system
├── js/
│   ├── config.js                       # Application constants and data
│   ├── auth-manager.js                 # Authentication and user management
│   ├── data-manager.js                 # Data persistence layer
│   ├── map-manager.js                  # Mapbox integration
│   └── utils.js                        # Utility functions
└── README.md
```
