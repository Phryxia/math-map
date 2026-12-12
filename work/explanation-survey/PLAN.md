# 수학농장 문서 전수조사와 설명 개선

아이겐 지시(2026-12-12): 수학농장(Phryxia/math-map) 문서를 전수조사해서 설명을 개선한다. 작업을 쪼개 스레드마다 자율로 수행한다.

## 나눈 기준

문서 3112 개를 마지막 줄 태그의 첫 태그(주 분야)로 11 묶음에 나눴다. 가까운 분야끼리 묶어 한 스레드가 선수관계를 이어 읽을 수 있게 했고, 한 묶음이 300 개 안팎이 되게 맞췄다. 문서 목록은 같은 폴더의 `batch-<번호>-<이름>.txt` 에 한 줄에 id 하나로 있다.

| 묶음 | 분야 태그 | 문서 수 |
| - | - | - |
| 01-analysis | analysis | 333 |
| 02-probability | probability | 279 |
| 03-number-theory | number_theory, cryptography | 281 |
| 04-optimization-ml | optimization, machine_learning | 275 |
| 05-combinatorics-graph | combinatorics, graph_theory | 335 |
| 06-statistics-info-signal-measure | statistics, information_theory, signal_processing, measure_theory | 279 |
| 07-linear-functional | linear_algebra, functional_analysis | 272 |
| 08-algebra | algebra, group_theory, ring_theory, field_theory, category_theory | 296 |
| 09-geometry-topology-complex | complex_analysis, differential_geometry, algebraic_topology, topology | 347 |
| 10-computation | computation, algorithms, complexity, data_structures | 314 |
| 11-foundations | logic, set_theory, order_theory, philosophy_of_math, foundations | 101 |

## 무엇을 고치는가

기준은 하나다. 선수지식 문서만 읽고 온 독자가 이 문서만으로 혼자 공부할 수 있는가. 판정은 스레드가 문서를 직접 읽고 한다. 낱말 목록이나 정규식으로 문장을 판정하지 않는다.

- 문체와 설명은 저장소 루트의 `PHROLOVA.md` 를 따른다. 메모리 `/channel_private/phrolova-instructions.md` 를 읽을 수 있으면 그쪽의 같은 절이 최신이다.
- 기호와 용어가 쓰이기 전에 정의되는가. 정의되지 않은 기호, 순환 설명, 건너뛴 식 단계가 있으면 고친다.
- 직관에서 정의로, 정의에서 예시로 이어지는가. 정의 뒤에 작은 예가 있고 그 예가 정의의 조건을 실제로 보여 주는가.
- 식은 무엇(what)과 왜(why)를 먼저 말하고 계산 절차는 뒤에 둔다. 조작한 단계는 조작 전과 후의 식을 적는다.
- 설명에 필요한 링크와 간선이 빠졌으면 같은 분야와 이웃 분야 문서를 읽고 판단해 긋는다(CLAUDE.md 5절).
- 고치면서 분량을 부풀리지 않는다. 사실을 바꾸지 않는다. 확인할 수 없는 내용은 지우지 말고 큐에 적는다.

## 고치지 않는 것

- CLAUDE.md, PHROLOVA.md, dev/ 의 스크립트. 규칙이 부족하다고 보이면 아래 진행 파일에 적는다.
- 문서 구조(`# 개요` `# 직관` `# 정의` `# 성질` `# 활용` `# 연관 문서`)와 파일명. 문서 통합과 분할도 하지 않고 진행 파일에 후보로 적는다.
- 다른 묶음의 문서. 링크를 걸려고 다른 묶음 문서의 연관 문서 절을 고쳐야 할 때만 그 절을 고친다.

## 절차

1. 저장소를 받는다. 작업 브랜치는 `claude/math` 다. CLAUDE.md 0절의 git 원칙(force push 금지, 다른 브랜치 금지, push 전 `git pull --rebase`)을 그대로 지킨다. 다른 스레드와 루틴이 같은 브랜치에 동시에 push 한다.
2. 진행 파일 `progress-<번호>-<이름>.md` 를 이 폴더에 만들고, 이미 있으면 읽어서 이어 간다. 끝낸 id, 고친 요지 한 줄, 남긴 문제를 적는다.
3. 묶음의 문서를 선수관계 순(`node dev/graph.mjs topo` 순서)으로 읽는다. 한 번에 문서 10 개 안팎을 고치고 커밋해 push 한다. 커밋 메시지는 `fix/math-map-explanations: <묶음> <첫 id>..<끝 id> 설명 개선` 꼴이고 끝에 `Co-Authored-By: Claude Opus 5.5 <noreply@anthropic.com>` 를 붙인다.
4. `$` 나 `\` 가 든 자리는 스크립트로 고치지 않고 Edit 도구로 한 자리씩 고친다(CLAUDE.md 0절). sed, python 으로 문서를 바꾸지 않는다.
5. 커밋 전에 `node dev/graph.mjs validate && node dev/graph.mjs cycles && node dev/order-check.mjs && node dev/link-check.mjs` 와 CLAUDE.md 4절의 수식 grep 을 돌린다. `node dev/render-check.mjs <id ...>` 도 돌린다. 아이겐이 12-12 에 markdown-it 설치를 승인했으니, 처음 한 번 저장소에서 `npm install` 로 package.json 의 markdown-it 을 받는다. CLAUDE.md 9절의 GitHub 렌더 검사는 돌리지 않는다(12-12 아이겐 지시, 부하 때문).
6. 묶음을 다 끝내면 진행 파일 맨 위에 끝났다고 적고, 고친 문서 수와 남긴 문제를 몇 줄로 보고한다.

## 막혔을 때

스레드가 스스로 판단해 진행한다. 아이겐만 정할 수 있는 것(문서 삭제, 통합, 규칙 변경)은 진행 파일에 후보로 남기고 다음 문서로 간다.
