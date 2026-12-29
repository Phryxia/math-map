# 그래프 이론 개관

# 개요

그래프 이론(graph theory)은 점들과, 그 가운데 어느 두 점이 이어져 있는지만 남긴 구조를 다루는 분야다. 지하철 노선도에서 두 역 사이를 가장 적은 정거장으로 가는 길을 찾는 문제, 시험 시간표에서 같은 학생이 듣는 두 과목을 같은 시간에 놓지 않는 문제가 이 꼴이다. 역이나 과목을 점으로, 바로 이웃한 역이나 함께 듣는 학생이 있는 과목을 선으로 그리면 문제가 그림 하나로 적히고, 그 그림의 연결 구조만으로 답이 나온다.

처음 읽는 사람은 [그래프](graphs.md)에서 시작한다.

# 지도

```mermaid
graph TD
  ST["집합"] --> GR["그래프"]
  GR --> GS2["그래프 탐색"]
  GR --> DG["위상정렬"]
  GR --> GC["그래프 색칠"]
  GR --> MA["매칭"]
  GR --> NF["네트워크 흐름"]
  GR --> GI["그래프 동형"]
  GR --> GL["그래프 Laplacian"]
  EC["Euler 지표"] --> PG["평면 그래프"]
  GR --> PG
  LP["선형계획법"] --> NF
  GC --> LT["Lovász 세타 함수"]
  LT --> PF["완벽그래프와 강한 완벽그래프 정리"]
  GI --> CR["Color refinement"]
  CR --> GN["그래프 신경망의 표현력"]
  MT["Matroid"] --> MS["최소 신장트리"]
  GL --> ER["유효저항"]
  GL --> EG["Expander 그래프"]
  EV["고윳값"] --> EG
  ER --> SS["스펙트럼 희소화"]
  EG --> RG["Ramanujan 그래프의 명시적 구성"]
```

# 갈래

처음 읽는 사람은 기본 구조를 순서대로 읽는다. 그 뒤는 네 방향으로 갈린다. 색칠과 매칭은 조합적 논증으로, 알고리즘과 최적화는 탐욕 규칙과 흐름으로, 동형과 구별은 라벨을 잊은 동일성의 판정으로, 스펙트럼 그래프 이론은 인접행렬의 고윳값으로 간다.

## 기본 구조

먼저 읽을 것: [집합](sets.md)(기초 개관), [동치관계](equivalence-relations.md)(기초 개관), [부분순서](partial-orders.md)(순서론 개관), [Seese 정리](seese-theorem.md)(계산 개관). 시작 문서: [그래프](graphs.md).

- [그래프](graphs.md): 정점과 간선, 차수, 경로와 연결성
  - [König 보조정리](konig-lemma.md): 자식이 유한 개인 무한 나무에 끝없는 가지가 있다는 정리, 유한 부분의 칠하기를 마디로 하는 나무, 차수가 유한한 연결 무한 그래프의 무한한 길, 곱공간의 콤팩트성, ACA₀ 와의 동치
  - [Cayley 공식](cayley-formula.md): 이름 붙은 나무가 nⁿ⁻² 개라는 정리, Prüfer 부호와 차수 분포
  - [강성 이론](rigidity-theory.md): 막대-관절 틀이 막대 길이를 지킨 채 움직이는지 정하는 이론, 무한소 운동과 강성 행렬의 계수 dn − C(d+1, 2), 평면의 2n − 3 셈 조건을 쓰는 Laman 정리, 3 차원의 두 바나나 반례, 단체 다면체 그래프의 강성. 선형대수 개관의 선형사상을 먼저 읽는다
- [그래프 탐색](graph-search.md): DFS(depth-first search)와 BFS(breadth-first search), 탐색 트리와 간선 분류, 강연결성분
- [위상정렬](topological-sort.md): 방향 비순환 그래프(directed acyclic graph, DAG)의 정점을 간선 방향과 맞는 한 줄로 놓는 순서
  - [강연결성분](strongly-connected-components.md): 서로 오갈 수 있는 정점의 동치류와 그 응축이 DAG 라는 정리, 종료 시각으로 성분의 순서를 정하는 Kosaraju 알고리즘과 DFS 한 번의 Tarjan 알고리즘, 2-SAT 판정
- [평면 그래프](planar-graphs.md): Euler 공식과 Kuratowski 정리
  - [교차수 부등식](crossing-number-inequality.md): 변이 많을 때 교차수의 세제곱 하한, 무작위 부분그래프 논증
  - [완전그래프의 교차수](complete-graph-crossing-number.md): $\mathrm{cr}(K_n)$ 의 확정값과 Guy 의 그림, 두 번 세기 하한
  - [Steinitz 정리](steinitz-theorem.md): 3 차원 볼록 다면체의 그래프가 3-연결 평면 그래프와 같다는 정리, Schlegel 도형과 Balinski 정리, Δ–Y 변환과 원 채움에 의한 실현
  - [원 채움 정리](circle-packing-theorem.md): 모든 평면 그래프가 내부가 겹치지 않는 원판들의 접촉 그래프라는 Koebe–Andreev–Thurston 정리, 동전 넷의 K₄ 와 반지름 2/√3 − 1, 극대 평면 그래프에서의 Möbius 유일성, 각의 합을 맞추는 반지름 반복, 쌍대 원 채움으로 얻는 다면체 실현, 이산 등각 사상과 분리자
  - [평면 분리자 정리](planar-separator-theorem.md): 정점 n 개의 평면 그래프에서 O(√n) 개를 지워 조각을 2n/3 이하로 나누는 Lipton–Tarjan 정리, 5 × 5 격자의 가운데 줄, 너비 우선 탐색의 층과 짧은 기본 순환, 격자로 본 최적성, 중첩 분할과 [근사 알고리즘](approximation-algorithms.md)
    - [중첩 분할](nested-dissection.md): 분리자를 맨 나중에 소거하기를 재귀로 되풀이하는 Gauss 소거 순서, 별 그래프의 채움 12 와 0, 소거 그래프와 채움 간선, 격자와 평면 그래프의 O(n log n) 채움과 O(n³ᐟ²) 곱셈, 채움 최소화의 NP-완전성. 선형대수 개관의 Gauss 소거법을 먼저 읽는다
      - [최소 차수 순서](minimum-degree-ordering.md): 매 단계 소거 그래프에서 차수가 가장 작은 정점을 소거하는 순서, 한 단계 채움의 상한 d(d−1)/2, Markowitz 규칙, 현 그래프에서 채움 0 을 주는 최소 채움 규칙, 몫 그래프와 근사 최소 차수
      - [현 그래프](chordal-graphs.md): 길이 4 이상의 순환마다 현이 있는 그래프, 채움 없는 소거 순서와 완벽 소거 순서, Dirac 정리와 Fulkerson–Gross 정리, 사전식 너비 우선 탐색의 선형 시간 인식, 극대 클릭과 채색, 채움 최소화와 나무폭, 나무의 부분나무 표현
        - [구간 그래프](interval-graphs.md): 수직선의 구간들이 겹치는 관계로 정한 그래프, 회의실 배정의 색칠 수와 한 점을 지나는 구간 수, Helly 성질, Gilmore–Hoffman 과 Fulkerson–Gross 의 특징, PQ 나무의 선형 시간 인식
          - [단위 구간 그래프](unit-interval-graphs.md): 길이가 같은 구간으로 표현되는 구간 그래프, 발톱 K₁,₃ 이 단위 길이로 안 되는 까닭, 단위·고유·발톱 없음이 동치라는 Roberts 정리, 닫힌 이웃이 연속한 정점 순서
        - [소거 나무](elimination-trees.md): 각 정점의 부모를 채운 그래프에서 더 큰 이웃 가운데 가장 작은 것으로 정한 나무, 경로 정리와 조상 정리, 조상관계 없는 열의 동시 계산과 나무 높이, 행 부분나무, 위상순 재배열, 다전선 방법
          - [다전선 방법](multifrontal-method.md): 소거 나무의 정점마다 큰 이웃만 모은 밀집 전선 행렬에서 소거하고 Schur 보수인 갱신 행렬을 부모에게 확장 합으로 넘기는 방법, 후위순과 스택, 초절점. 선형대수 개관의 Schur 보수를 먼저 읽는다
          - [희소 Cholesky 분해](sparse-cholesky-factorization.md): 0 아닌 칸의 자리를 먼저 정하는 기호 분해와 그 칸만 채우는 수치 분해, 자식 열의 구조를 합치는 열 구조 식, 왼쪽 보기 계산, 저장량과 곱셈 횟수, 초절점
            - [열 소거 나무](column-elimination-trees.md): 대칭이 아닌 행렬의 열 교차 그래프, 곧 AᵀA 의 소거 나무. 부분 피벗 LU 의 구조 한계, 열 사이의 의존, 행마다 경로로 바꿔 행렬 곱 없이 구하는 방법, QR 분해의 R
  - [Sylvester 네 점 문제](sylvester-four-point.md): 무작위 네 점이 볼록 위치일 확률, Blaschke 의 극값과 직선 교차수의 점근 상수
- [그래프 마이너](graph-minors.md): 정렬 준순서와 유한 금지 마이너
- [Nowhere dense 그래프 모임](nowhere-dense-graph-classes.md): 반지름 r 이하 덩어리를 합쳐 만들 수 있는 완전 그래프의 크기가 유계인 모임, 얕은 마이너와 유계 확장, 1차 논리 모델 검사의 경계
- [나무폭](treewidth.md): 주머니로 묶은 나무 분해, 마이너 단조성, 주머니 단위 동적 계획법
  - [경로폭](pathwidth.md): 주머니를 한 줄로 늘어놓은 분해의 폭, 구간 그래프와 정점 탐색 수와의 일치
    - [나무 깊이](tree-depth.md): 간선이 조상과 자손 사이에만 오는 뿌리 있는 숲의 가장 작은 높이, 경로의 로그 값, 경로폭과의 부등식, 유계 확장 모임의 낮은 나무 깊이 색칠
  - [가지폭](branchwidth.md): 간선 집합의 가르기로 재는 폭, 나무폭과의 상수배 관계와 평면 그래프의 쌍대성
- [Hamilton 순환](hamiltonian-cycles.md): Dirac 과 Ore 의 차수 조건, 닫힘, 판정의 NP-완전성
  - [그래프 강인성](graph-toughness.md): 지운 정점 수와 남은 조각 수의 비의 최솟값, Hamilton 그래프의 1 강인성과 Chvátal 의 강인성 추측, 완전 매칭과 k 인자의 충분조건
  - [기사 여행](knights-tour.md): 기사의 그래프에서 Hamilton 경로와 순환, 두 색 논증으로 홀수 판에 닫힌 여행이 없다는 것, Schwenk 정리, 작은 판의 여행 수와 Warnsdorff 규칙
- [Euler 회로](eulerian-circuits.md): 모든 변을 한 번씩 지나는 닫힌 걸음이 모든 차수가 짝수인 것과 동치라는 Euler 정리, Hierholzer 알고리즘과 유향 Euler 회로의 개수 공식
  - [de Bruijn 수열](de-bruijn-sequences.md): 길이 n 인 문자열을 모두 한 번씩 담는 길이 kⁿ 의 순환 수열, de Bruijn 그래프의 Euler 회로와 개수 공식, Lyndon 단어와 최대 길이 수열

## 색칠과 매칭

먼저 읽을 갈래: 기본 구조. 먼저 읽을 것: [셈의 기본 원리](counting-principles.md)(조합론 개관), [비둘기집 원리](pigeonhole-principle.md)(조합론 개관). 시작 문서: [그래프 색칠](graph-coloring.md).

- [그래프 색칠](graph-coloring.md): 채색수, 탐욕 상한, 4색 정리
  - [Brooks 정리](brooks-theorem.md): 완전 그래프와 홀수 고리가 아닌 연결 그래프는 최대 차수만큼의 색으로 칠해진다는 정리, 맨 뒤 정점의 두 이웃에 같은 색을 주는 탐욕 순서, Lovász 의 증명, 목록 색칠에서의 같은 진술
  - [4색 정리](four-color-theorem.md): 평면 그래프는 네 색으로 칠해진다는 정리, 불가피 집합과 축약 가능 배치, Euler 공식의 방전법, Appel–Haken 과 Robertson–Sanders–Seymour–Thomas 의 증명, Kempe 의 오류, 간선 3 색칠과의 Tait 동치. 기본 구조 갈래의 평면 그래프를 먼저 읽는다
  - [Grötzsch 정리](grotzsch-theorem.md): 삼각형이 없는 평면 그래프는 세 색으로 칠해진다는 정리, 둘레 6 이상의 쉬운 경우, Thomassen 의 목록 색칠 증명, 삼각형 셋 이하의 Grünbaum–Aksenov 확장, 선형 시간 알고리즘
  - [그래프의 종수](graph-genus.md): 그래프를 교차 없이 그리는 곡면의 최소 손잡이 수, 곡면 위 Euler 공식의 하한, 완전그래프의 Ringel–Youngs 정리, 곡면 지도의 채색수 상한인 Heawood 공식과 그 정확성, 판정의 NP-완전성. 기본 구조 갈래의 평면 그래프와 위상 개관의 곡면의 분류를 먼저 읽는다
  - [그래프 퇴화도](graph-degeneracy.md): 모든 부분그래프에 차수 d 이하의 정점이 있는 가장 작은 d, 최소 차수 제거 순서의 선형 시간 계산, k-핵, 수목도와의 부등식
  - [Tutte 다항식](tutte-polynomial.md): 채색 다항식과 신장트리 개수를 함께 거두는 두 변수 불변량
  - [목록 색칠](list-coloring.md): 정점마다 허용된 색의 목록 안에서 칠하는 색칠과 선택수, Alon–Tarsi 정리와 평면 그래프의 Thomassen 5 선택 가능성, 이분그래프 간선의 Galvin 정리
  - [임계 그래프](critical-graphs.md): 간선 하나만 지워도 채색수가 줄어드는 그래프, 최소 차수 k−1 과 퇴화도 상한, 절단점이 없음, 3 임계 그래프는 홀수 고리, Hajós 합과 Hajós 정리, Gallai 의 저차수 정점 블록
  - [Mycielski 구성](mycielskian.md): 정점마다 이웃이 같은 복사본과 그 복사본 전체에 이은 정점 하나를 더하는 구성, 삼각형 없음의 보존과 채색수가 하나 느는 증명, Grötzsch 그래프, 분수 채색수의 점화식
  - [Hadwiger 추측](hadwiger-conjecture.md): t 색이 드는 그래프는 Kₜ 를 마이너로 갖는다는 추측, Hadwiger 수, t ≤ 4 의 증명, t = 5 와 4색 정리의 동치, Robertson–Seymour–Thomas 의 t = 6, Kostochka–Thomason 상한, Hajós 추측의 반례. 기본 구조 갈래의 그래프 마이너를 먼저 읽는다
  - [Gallai–Hasse–Roy–Vitaver 정리](gallai-hasse-roy-vitaver.md): 어떤 방향을 주어도 정점 수가 채색수 이상인 방향 경로가 있고 등호가 되는 방향이 있다는 정리, 순환 없는 최대 부분 그래프로 하는 증명, 토너먼트의 Hamilton 경로
  - [그래프 준동형](graph-homomorphisms.md): 이웃을 이웃으로 보내는 정점 사상, 색칠과 독립집합을 준동형 수로 세는 H 색칠, 핵, Hell–Nešetřil 이분법, 준동형 수로 정해지는 그래프와 준동형 밀도
    - [그래프의 핵](graph-cores.md): 자기 준동형이 모두 전단사인 그래프, 핵의 존재와 유일성, 이분그래프의 핵 K₂ 와 홀수 고리의 사슬, 서로소 합과 곱이 상계와 하계인 준동형 순서, Welzl 의 조밀성, Hedetniemi 추측의 반례
      - [Hedetniemi 추측](hedetniemi-conjecture.md): 텐서곱의 채색수가 두 채색수의 최솟값이라는 추측, 지수 그래프 Kₙᴳ 로의 환원, n=1, 2, 3 에서의 성립, Shitov 의 반례와 Tardif 의 n=13 반례, 분수 판본
        - [곱셈적 그래프](multiplicative-graphs.md): 곱이 자기에게 보내지면 한 인수도 보내지는 그래프, 지수 그래프로 하는 판정, 핵에만 의존하는 성질과 준동형 순서의 기약 원소, K₂ 와 K₃ 와 홀수 고리와 원형 클릭의 곱셈성, K₁₃ 의 반례
    - [원형 채색수](circular-chromatic-number.md): 둘레 r 인 원 위의 점을 이웃끼리 1 이상 떨어지게 주는 색칠의 최소 r, (p, q) 색칠과 원형 클릭으로의 준동형, 올림이 채색수라는 Vince 정리, 분수 채색수 하한, 홀수 순환의 2 + 1/k, Bondy–Hell 사슬, 평면 쌍대의 원형 흐름수
- [de Bruijn–Erdős 정리](de-bruijn-erdos-theorem.md): 모든 유한 부분그래프가 k 색으로 칠해지면 무한 그래프 전체가 k 색으로 칠해진다는 정리, Tychonoff 정리와 콤팩트성 증명, 선택 원리의 역할
  - [평면의 채색수](chromatic-number-of-the-plane.md): 거리 1 인 두 점이 다른 색을 받는 평면 색칠의 최소 색 수, Moser 방추의 하한 4 와 육각형 무늬의 상한 7, de Grey 의 하한 5
- [매칭](matchings.md): 이분그래프의 완전매칭 조건
  - [Tutte 정리](tutte-theorem.md): 정점을 지운 뒤 남는 홀수 성분의 수로 완전 매칭의 존재를 판정하는 정리, 최대 매칭 크기의 Tutte–Berge 공식과 Petersen 정리
  - [Hopcroft–Karp 알고리즘](hopcroft-karp-algorithm.md): 가장 짧은 증가 경로들을 겹치지 않게 한꺼번에 바꾸는 단계를 되풀이해 이분그래프의 최대 매칭을 O(m√n) 시간에 찾는 알고리즘, 층 그래프, 최단 길이가 단계마다 늘어난다는 정리, 단계 수 2√n, 단위 용량 흐름의 Dinic 알고리즘
  - [꽃 알고리즘](blossom-algorithm.md): 일반 그래프의 최대 매칭을 찾을 때 탐색이 놓치는 홀수 고리를 정점 하나로 줄이는 알고리즘, 교대 나무의 바깥 정점과 안쪽 정점, 꽃과 밑점과 줄기, 축약 전후로 증가 경로의 유무가 같다는 Edmonds 정리, O(n³) 구현과 Tutte–Berge 증명서
    - [가중 꽃 알고리즘](weighted-blossom-algorithm.md): 간선 가중치의 합이 가장 큰 매칭을 정점과 홀수 집합의 쌍대 값으로 찾는 원-쌍대 알고리즘, 상보 여유 조건, 매칭 다면체 정리의 알고리즘 증명, O(n³) 와 Gabow 의 O(nm+n² log n), 완전 매칭 판본. 최적화 개관의 매칭 다면체를 먼저 읽는다
    - [Micali–Vazirani 알고리즘](micali-vazirani-algorithm.md): 정점마다 짝수 걸음과 홀수 걸음의 최단 거리를 따로 적고 양 끝이 같은 짝홀로 닿는 다리에서 두 방향으로 내려가 가장 짧은 증가 경로를 모으는 일반 그래프 최대 매칭, 단계 수 2√n 과 한 단계 O(m) 시간
  - [안정 매칭](stable-matching.md): 서로를 지금 짝보다 좋아하는 두 사람이 없는 짝짓기, Gale–Shapley 의 지연 수락 알고리즘과 청혼하는 쪽의 최적성, 안정 매칭의 격자
    - [병원–수련의 문제](hospitals-residents-problem.md): 정원이 있는 병원과 수련의의 안정 배정, 병원 복제로 바꾸는 안정 매칭 문제, 어느 안정 배정에서나 배정받는 수련의와 채우는 자리 수가 같다는 시골 병원 정리, 부부 지원과 병원의 조작
    - [최상위 거래 순환](top-trading-cycles.md): 집 한 채씩을 가진 사람들이 가장 원하는 집의 주인을 가리켜 생긴 순환대로 바꾸는 절차, 엄격한 핵의 유일성, 전략 무관성과 Ma 의 특징짓기, 신장 교환과 학교 배정
    - [안정 매칭의 회전](stable-matching-rotations.md): 남자 몇 명이 짝을 한 칸씩 돌려 다른 안정 매칭으로 옮기는 교환, 회전 순서의 하향닫힌 집합과 안정 매칭의 전단사, 셈의 #P 완전성과 공평한 안정 매칭
      - [안정 룸메이트 문제](stable-roommates-problem.md): 한 집단을 둘씩 짝짓는 안정 짝짓기, 청혼과 거절로 목록을 줄이는 첫째 단계와 회전을 지우는 둘째 단계의 Irving 알고리즘, 안정 짝짓기가 없는 예, 안정 분할과 동점의 NP-완전성
    - [안정 매칭 다면체](stable-matching-polytope.md): 안정 매칭들의 볼록 껍질을 쌍마다 차단 쌍을 막는 일차부등식으로 적는 Vande Vate 정리, 문턱으로 분수점을 안정 매칭으로 쪼개는 구성, 최적·중앙 안정 매칭
  - [Vizing 정리](vizing-theorem.md): 간선 채색수가 최대 차수이거나 그보다 하나 많다는 정리, 1 종과 2 종, 부채와 교대 경로의 증명, 이분그래프의 König 간선 색칠 정리, 홀수 완전그래프와 Petersen 그래프, Δ=3 판정의 NP-완전성, 중복 간선의 Shannon 상한
    - [Snark](snarks.md): 간선 3 색칠이 없고 둘레 5 이상, 순환 4 간선 연결인 3 정칙 그래프, 홀짝 보조정리와 작은 절단의 환원, 꽃 snark, Tutte 의 간선 색칠 추측
      - [Fulkerson 추측](fulkerson-conjecture.md): 다리 없는 3 정칙 그래프의 간선을 정확히 두 번 덮는 완전 매칭 여섯 개가 있다는 추측, Petersen 그래프의 여섯 매칭, Edmonds 정리로 얻는 분수판, Berge 추측과의 동치
- [완벽그래프와 강한 완벽그래프 정리](perfect-graphs.md): 채색수와 클릭 수가 모든 유도부분그래프에서 같은 그래프
  - [순열 그래프](permutation-graphs.md): 순열에서 뒤바뀐 두 수를 이은 그래프, 두 줄 선분의 엇갈림, 클릭은 감소 부분수열이고 독립집합은 증가 부분수열, 그래프와 여그래프가 모두 비교 가능성 그래프라는 특징, Erdős–Szekeres 부등식. 순서 이론 개관의 비교 가능성 그래프를 먼저 읽는다

## 알고리즘과 최적화

먼저 읽을 갈래: 기본 구조. 먼저 읽을 것: [유한 확률 공간](probability.md)(확률 개관). 시작 문서: [최소 신장트리](minimum-spanning-tree.md).

- [최소 신장트리](minimum-spanning-tree.md): [탐욕 알고리즘](greedy-algorithms.md)이 최적해를 주는 독립성 구조
  - [유향 신장트리](arborescences.md): 뿌리에서 모든 정점으로 경로가 하나씩 있는 호의 집합, 순환을 줄이는 Chu–Liu/Edmonds 최소 비용 알고리즘과 Edmonds 가지 정리
  - [접합 나무](junction-trees.md): 극대 클릭을 같은 변수가 끊기지 않게 이은 나무, running intersection 성질, 현 그래프와의 동치, 교집합 크기의 최대 가중 생성 나무, 메시지 왕복으로 모든 주변분포를 얻는 알고리즘. 기본 구조의 현 그래프와 확률 개관의 확률 그래프 모형을 먼저 읽는다
- [Steiner 나무 문제](steiner-tree-problem.md): 단말 밖의 정점을 지나도 되는 최소 비용 연결 나무, 거리 폐포의 2-근사와 Dreyfus–Wagner 동적 계획법, Euclid 판본의 120° 조건
  - [Steiner 비](steiner-ratio.md): 최소 Steiner 나무와 최소 신장트리의 길이의 비의 하한, 일반 거리의 1/2 와 직교 거리의 2/3, 정삼각형의 √3/2 와 Gilbert–Pollak 추측
- [중국인 우편배달부 문제](chinese-postman-problem.md): 모든 변을 한 번 이상 지나는 가장 짧은 닫힌 걸음, 홀수 차수 정점의 최소 가중치 완전 매칭으로 하는 환원과 T-join, 유향 판본의 수송 문제, 혼합 그래프와 시골 우편배달부 문제의 어려움. 기본 구조의 Euler 회로, 색칠과 매칭의 매칭, 계산 개관의 최단경로를 먼저 읽는다
  - [T-join](t-joins.md): 정해진 정점에만 홀수 개의 변이 붙는 변 집합, 연결성분마다 짝수 개라는 존재 조건, 대칭차, 최단경로로 짝짓는 최소 T-join, 음수 무게 무향 최단경로, T-cut 과의 쌍대성과 이분 그래프의 Seymour 정리
  - [시골 우편배달부 문제](rural-postman-problem.md): 정해진 변들만 모두 지나는 가장 짧은 닫힌 걸음, 필수 변의 홀수 차수 정점으로 하는 T-join 하한, 필수 변이 연결일 때의 다항 시간 풀이, Hamilton 순환에서 하는 NP-어려움 환원, 성분을 최소 신장트리로 잇는 Frederickson 의 3/2 근사
    - [용량 제한 호 경로 문제](capacitated-arc-routing-problem.md): 용량이 정해진 차량들이 작업할 변을 나누어 맡고 창고를 오가는 걸음들의 길이 합을 최소화하는 문제, 작업과 빈 이동, 시골 우편배달부 문제와 차량 경로 문제를 특수 사례로 둔 NP-어려움, 순서를 정한 순회를 순환 없는 그래프의 최단경로로 끊는 Ulusoy 분할, 정점 경로 문제로의 변환. 계산 개관의 차량 경로 문제를 먼저 읽는다
  - [혼합 우편배달부 문제](mixed-postman-problem.md): 양방향 변과 일방통행 호가 섞인 그래프의 가장 짧은 닫힌 걸음, 짝수 차수와 절단 균형으로 된 Ford–Fulkerson 의 Euler 조건, 짝수 차수인 경우의 최소 비용 흐름 풀이, 일반 경우의 NP-완전성, 5/3 와 3/2 근사
- [최대 절단](max-cut.md): 정점을 두 무리로 나눠 사이의 변을 가장 많게 하는 문제, 이분 그래프와 홀수 순환, 국소 최적 나눔의 절반 하한과 Edwards 하한, NP-완전성과 평면 그래프의 T-join 풀이, Goemans–Williamson 의 0.878 근사. 계산 개관의 NP-완전성을 먼저 읽는다
- [네트워크 흐름](network-flow.md): 흐름의 최댓값과 절단의 최솟값이 같다
  - [Dinic 알고리즘](dinic-algorithm.md): 출발점에서 가장 가까운 간선만 남긴 층 그래프에 차단 흐름을 흘리는 단계를 되풀이하는 최대 흐름 알고리즘, 단계마다 최단 거리가 늘어난다는 정리, O(V²E) 시간, 단위 용량에서의 단계 수 상한
  - [push–relabel 알고리즘](push-relabel-algorithm.md): 정점에 남는 양을 허용한 선흐름을 높이가 하나 낮은 이웃으로 보내고, 보낼 곳이 없으면 높이를 올려 최대 흐름을 찾는다. 높이의 상한 2n−1, O(n²m) 시간, 활성 정점 선택 규칙
  - [최소 비용 흐름](min-cost-flow.md): 정한 양을 보내는 흐름 가운데 비용 합이 최소인 것, 잔여 그래프의 음수 순환 조건과 퍼텐셜 조건, 연속 최단 경로법과 꺾은선 비용 함수, 수송 문제와 할당 문제
    - [할당 문제](assignment-problem.md): 비용 표에서 행과 열마다 하나씩 골라 합을 최소화하는 짝짓기, 행과 열의 빼기로 얻는 쌍대 하한과 등식 부분그래프, 헝가리안 방법과 덮개 갱신의 정당성, 최소 비용 흐름과의 대응. 매칭을 먼저 읽는다
      - [병목 할당 문제](bottleneck-assignment-problem.md): 짝들의 비용 가운데 최댓값을 최소화하는 짝짓기, 문턱 그래프의 완전 매칭과 이분 탐색, 부분행렬로 쓰는 최소최대 등식
    - [수송 문제](transportation-problem.md): 공급지와 수요지 사이 운송량의 비용 합을 최소화하는 표, 북서 모서리 규칙과 Vogel 근사법, 기저 해의 칸 수와 신장 트리, u+v 로 하는 최적성 판정
    - [네트워크 단체법](network-simplex-method.md): 신장 트리 위의 흐름에서 트리 밖 간선 하나를 넣고 순환의 간선 하나를 빼는 피벗, 기저와 신장 트리의 대응, 트리 퍼텐셜의 축소 비용과 순환 비용, 강허용 트리. 단체법(최적화 개관)을 먼저 읽는다
    - [볼록 비용 흐름](convex-cost-flow.md): 간선 비용이 흐르는 양의 볼록함수인 흐름, 한계 비용의 평행 간선으로 바꾸는 최소 비용 흐름, 잔여 순환과 퍼텐셜의 최적성 조건, 용량 스케일링, Wardrop 균형과 전기 회로. 볼록성(최적화 개관)을 먼저 읽는다
      - [바람 부는 우편배달부 문제](windy-postman-problem.md): 변을 지나는 비용이 방향마다 다른 그래프에서 모든 변을 지나는 가장 싼 닫힌 걸음, 변마다 두 방향의 횟수를 둔 정수계획, 혼합 우편배달부 문제를 특수 사례로 둔 NP-어려움, 대칭 순환에서 중국인 우편배달부 문제로 옮기는 퍼텐셜 논증, Euler 그래프에서 알짜 흐름을 홀수로 맞춰 볼록 비용 순환으로 푸는 Win 의 정리, 홀수 절단 부등식. 혼합 우편배달부 문제를 먼저 읽는다
    - [최소 평균 순환 제거법](minimum-mean-cycle-canceling.md): 잔여 그래프에서 간선당 평균 비용이 가장 작은 순환을 흘리기를 되풀이하는 알고리즘, ε 최적 흐름과 최소 평균 순환 값의 관계, m 번마다 ε 이 1 − 1/n 배로 주는 논증과 Goldberg–Tarjan 의 강다항 반복 횟수, 최대 흐름의 Edmonds–Karp 선택 규칙과의 관계. 그래프 개관 밖의 최소 평균 순환(계산 개관)을 먼저 읽는다
      - [비용 척도 조정 알고리즘](cost-scaling-algorithm.md): ε 최적 조건의 폭을 반씩 줄이며 축소 비용이 음수인 간선으로 남는 양을 보내고 보낼 곳이 없으면 퍼텐셜을 내리는 다듬기 단계, ε 이 1/n 보다 작을 때의 최적성, O(n²m log(nC)) 시간
        - [Tardos 알고리즘](tardos-algorithm.md): 비용을 균형인 축소 비용으로 바꾸고 크기 (n+1)m 의 정수로 반올림한 문제의 퍼텐셜로 흐름이 정해지는 간선을 고정해 지우기를 되풀이하는 첫 강다항 시간 최소 비용 흐름 알고리즘, 간선 고정 보조정리와 고정할 간선의 존재
  - [Hoffman 순환 정리](hoffman-circulation-theorem.md): 간선마다 하한과 상한이 있을 때 모든 정점에서 유입과 유출이 같은 흐름이 존재할 조건, 정점 묶음마다 들어와야 하는 양과 나갈 수 있는 양의 비교, 최대 흐름 환원과 정수성, Gale 의 공급-수요 정리
  - [다품종 흐름](multicommodity-flow.md): 여러 출발점–도착점 쌍이 같은 용량을 나눠 쓰는 흐름, 절단 조건이 성립해도 흐름이 없는 K₂,₃ 의 예, 거리 조건과 Hu·Okamura–Seymour 정리, 최대 동시 흐름과 절단 값의 O(log k) 차이
    - [가장 희소한 절단](sparsest-cut.md): 끊는 간선 수를 갈라지는 쌍의 수로 나눈 희소도가 가장 작은 나눔, 최대 동시 흐름 선형계획의 O(log k) 근사, Arora–Rao–Vazirani 의 O(√log n) 반정부호 근사, Cheeger 부등식
  - [Erdős–Gallai 정리](erdos-gallai-theorem.md): 정점마다 정한 이웃 수를 갖는 단순 그래프가 있을 조건, 차수가 큰 k 개 묶음의 부등식, 하나를 지우고 1 씩 빼는 Havel–Hakimi 절차, 2-교환, 이분 그래프의 Gale–Ryser 정리와 흐름 증명
    - [Threshold 그래프](threshold-graphs.md): 고립 정점이나 지배 정점을 하나씩 더해 만든 그래프, 생성열, 2K₂·P₄·C₄ 가 없다는 판정, 차수열이 그래프를 하나로 정한다는 것과 2-교환, 무게와 문턱으로 적는 Chvátal–Hammer 정리, Erdős–Gallai 부등식의 등호
    - [분할 그래프](split-graphs.md): 정점을 클릭과 독립집합으로 나눌 수 있는 그래프, 2K₂·C₄·C₅ 가 없고 여그래프와 함께 현 그래프라는 Földes–Hammer 정리, 차수열의 등식 하나로 판정하는 Hammer–Simeone 정리와 분할 거리. 현 그래프를 먼저 읽는다
    - [Fulkerson–Chen–Anstee 정리](fulkerson-chen-anstee-theorem.md): 정점마다 나가는 차수와 들어오는 차수를 정한 단순 방향 그래프가 있을 조건, 대각선이 0 인 0-1 행렬과 Gale–Ryser 정리의 k-1 보정, 사전식 순서의 앞 k 개로 줄이는 흐름 증명, Kleitman–Wang 절차, 2-교환과 3-순환 뒤집기
    - [토너먼트](tournaments.md): 모든 두 정점 사이에 화살표가 하나씩 있는 방향 그래프, 점수가 작은 k 개 묶음의 부등식으로 점수열을 판정하는 Landau 정리와 흐름 증명, 3-순환의 개수, 삽입으로 Hamilton 경로를 만드는 Rédei 정리, 강연결이면 Hamilton 순환이 있다는 Camion 정리, 점수가 가장 큰 정점이 왕이라는 정리. Hamilton 순환을 먼저 읽는다
      - [Seymour 두 번째 이웃 추측](seymour-second-neighborhood-conjecture.md): 화살표 두 개로 새로 닿는 정점이 하나로 닿는 정점보다 적지 않은 정점이 있다는 추측, 맞간선을 허용하면 거짓인 예, 토너먼트에서의 Fisher 정리, 중앙 순서의 구간 성질과 마지막 정점이 그런 정점이라는 Havet–Thomassé 정리, 일반 유향 그래프의 0.657 배 결과
      - [Sumner 보편 토너먼트 추측](sumner-universal-tournament-conjecture.md): 정점 2n-2 개의 토너먼트가 정점 n 개의 모든 방향 나무를 포함한다는 추측, 정칙 토너먼트로 본 2n-2 의 최적성, Häggkvist–Thomason 과 El Sahili 의 일차 상한, 큰 n 에서의 Kühn–Mycroft–Osthus 증명, 방향 경로에 대한 Havet–Thomassé 정리
        - [Burr 추측](burr-conjecture.md): 채색수가 2n-2 이상인 방향 그래프가 정점 n 개의 모든 방향 나무를 포함한다는 추측, 정칙 토너먼트로 본 최적성, 나가는 별, Gallai–Hasse–Roy–Vitaver 정리와 두 블록 경로, (n-1)² 과 n²/2 꼴의 상한
      - [Rosenfeld 추측](rosenfeld-conjecture.md): 정점 n 개의 토너먼트가 화살표 방향을 자리마다 정한 정점 n 개의 방향 경로를 모두 포함한다는 진술, 중앙 순서로 얻는 유향 Hamilton 경로, 다섯 정점 정칙 토너먼트의 예외 증명, 세 예외와 Havet–Thomassé 의 증명, Grünbaum 과 Thomason 의 앞선 결과
      - [토너먼트 해](tournament-solutions.md): 두 후보씩 다수결한 결과에서 당선 후보 집합을 정하는 규칙, Copeland 집합, 덮이지 않은 집합이 왕의 집합과 같다는 것, 꼭대기 순환과 맨 위 강연결성분, 세 해의 포함 관계, 모든 토너먼트가 다수결로 나온다는 McGarvey 정리
        - [Banks 집합](banks-set.md): 극대 추이적 부분토너먼트의 맨 앞 정점들, 덮이지 않은 집합에 포함된다는 것, 맨 앞에 정점을 더해 가는 다항 시간 절차와 원소 판정의 NP-완전성, 전략적 투표에서 나올 수 있는 결과 전부라는 Banks 정리
        - [Slater 집합](slater-set.md): 대결 결과와 어긋나는 쌍이 가장 적은 순위들의 맨 앞 후보, 중앙 순서와 같은 Slater 순서, 구간 성질과 유향 Hamilton 경로, 덮이지 않은 집합에 포함됨, 토너먼트의 최소 되먹임 호 집합의 NP 어려움과 근사 도식
  - [Lucchesi–Younger 정리](lucchesi-younger-theorem.md): 모든 유향 절단과 만나는 간선의 최소 수와 겹치지 않는 유향 절단의 최대 수가 같다는 정리, 교차 모임과 전체 쌍대 정수성, 평면 그래프의 되먹임 간선 집합, Woodall 추측. 전체 쌍대 정수성(최적화 개관)을 먼저 읽는다
  - [Nowhere-zero 흐름](nowhere-zero-flows.md): 모든 간선 값이 0 이 아니고 모든 정점에서 보존되는 흐름, 평면 그래프의 면 색칠과의 쌍대성, 3 정칙 그래프의 4 흐름과 간선 3 색칠, Tutte 의 5 흐름 추측과 Jaeger·Seymour 의 상한
    - [Seymour 6 흐름 정리](seymour-6-flow-theorem.md): 다리 없는 그래프의 nowhere-zero 6 흐름, 3 간선 연결 3 정칙 그래프로 줄이기, 정점을 공유하지 않는 순환들의 2 닫힘이 그래프 전체라는 보조정리, 새 간선이 둘 이하인 순환에 Z₃ 값을 고르는 구성과 짝홀 층을 합친 Z₂×Z₃ 흐름, Jaeger 8 흐름 정리와의 비교
    - [순환 이중 덮개 추측](cycle-double-cover-conjecture.md): 다리 없는 그래프의 모든 간선을 정확히 두 번 덮는 순환들이 있다는 추측, 평면 그래프의 면 테두리, 간선 3 색칠과 4 흐름이 주는 덮개, 8 흐름의 네 번 덮기, 최소 반례가 snark
      - [강한 순환 이중 덮개 추측](strong-cycle-double-cover-conjecture.md): 미리 고른 순환을 포함하는 순환 이중 덮개가 있다는 추측, K₄ 의 사각형을 포함하는 세 사각형, Hamilton 순환을 포함하는 덮개의 짝수 부분그래프 구성, 원형 그리기 추측
    - [Tutte 3 흐름 추측](tutte-3-flow-conjecture.md): 4 간선 연결인 그래프에 nowhere-zero 3 흐름이 있다는 추측, 들어오고 나가는 간선 수의 차가 3 의 배수인 모듈러 3 방향과의 동치, 3 정칙 그래프의 이분성 판정, Grötzsch 정리로 하는 평면 경우, Thomassen 과 Lovász–Thomassen–Wu–Zhang 의 8 과 6 간선 연결 정리, Kochol 의 5 간선 연결 동치
      - [원형 흐름](circular-flows.md): 값의 절댓값을 1 이상 r − 1 이하의 실수로 둔 흐름과 원형 흐름수, 올림이 정수 흐름수라는 Goddyn–Tarsi–Zhang 정리와 Hoffman 순환 정리의 반올림, p/q 판정, 3 정칙 그래프의 하한 3, 모듈러 (2k+1) 방향과의 동치, 평면 쌍대의 원형 채색수
      - [군 연결성](group-connectivity.md): 정점마다 정한 경계 조건을 값이 0 이 아닌 간선들로 맞추는 성질, nowhere-zero 흐름보다 강함, 고리 Cₙ 이 |A| ≥ n+1 에서만 A 연결이라는 계산, 축약 보존, 3 간선 연결의 |A| ≥ 6 과 신장나무 두 개의 |A| ≥ 4 충분조건, 5 간선 연결 Z₃ 연결 추측과 6 간선 연결 정리, Z₄ 와 Z₂×Z₂ 의 차이. Seymour 6 흐름 정리를 먼저 읽는다
        - [군 색칠](group-coloring.md): 간선마다 금지한 차이를 모두 피해 정점에 군의 원소를 주는 성질, 군 채색수와 채색수 및 퇴화도 사이의 부등식, 고리 Cₙ 의 군 채색수 3, 평면 그래프에서 쌍대 그래프의 군 연결성과의 동치. 색칠 갈래의 그래프 색칠을 먼저 읽는다
- [Menger 정리](menger-theorem.md): 두 정점 사이의 내부 서로소 경로의 최대 개수와 분리 집합의 최소 크기가 같다는 정리, 흐름으로 하는 증명, Whitney 의 k 연결 판정과 부채 보조정리
  - [Gomory–Hu 나무](gomory-hu-tree.md): 모든 정점 쌍의 최소 절단을 경로의 가장 가벼운 간선으로 담는 나무, 세 정점의 최소 절단 부등식, 최대 흐름 n − 1 번의 구성과 Gusfield 판본, 매칭 다면체의 분리 문제
  - [Karger 축약 알고리즘](karger-min-cut.md): 무작위 간선을 축약해 전역 최소 절단을 찾는 알고리즘, 성공 확률 1/C(n,2) 와 최소 절단 개수의 상한, Karger–Stein 재귀
  - [Stoer–Wagner 알고리즘](stoer-wagner-algorithm.md): 최대 인접 순서의 마지막 두 정점에서 최소 절단을 얻고 두 정점을 합치기를 n − 1 번 되풀이하는 결정적 전역 최소 절단 알고리즘
- [Lovász 떼어내기 정리](lovasz-splitting-off-theorem.md): 정점 하나의 간선을 둘씩 이어 붙여 없애면서 남은 정점의 간선 k 연결을 지키는 정리, 위험한 집합, k ≥ 2 와 짝수 차수의 조건, Mader 의 국소 판본
- [극소 k 연결 그래프](minimally-k-connected-graphs.md): 간선을 하나라도 빼면 간선 k 연결이 깨지는 그래프, 꽉 찬 집합의 교차 부등식, 차수 k 인 정점이 있다는 Mader 정리와 정점 판본의 Halin 정리
- [간선 연결도 증강](edge-connectivity-augmentation.md): 간선을 가장 적게 더해 간선 k 연결로 만드는 문제, 부분 분할의 결손이 주는 하한, 새 정점과 완전 떼어내기로 하는 Watanabe–Nakamura–Frank 정리, k = 1 의 예외와 나무의 잎 셈
- [귀 분해](ear-decomposition.md): 순환에서 시작해 경로를 하나씩 붙이는 분해, 2 연결과 열린 귀 분해의 동치(Whitney), 간선 2 연결과 Robbins 의 강한 방향 정리, 깊이 우선 탐색의 사슬 분해
  - [Gallai–Edmonds 분해](gallai-edmonds-decomposition.md): 최대 매칭이 덮지 않을 수 있는 정점과 그 이웃과 나머지로 나눈 분해, 인수 임계 성분과 Tutte–Berge 공식의 최댓값, Gallai 보조정리와 홀수 귀 분해
  - [블록-절단점 나무](block-cut-tree.md): 절단점 없는 극대 부분그래프와 절단점을 이은 나무, 두 블록이 공유하는 정점은 하나 이하, 깊이 우선 탐색의 low 값으로 하는 선형 시간 계산
  - [Nash-Williams 방향 정리](nash-williams-orientation-theorem.md): 간선 2k 연결 그래프의 k 호 연결 방향, 짝수 차수 그래프의 닫힌 걸음 방향, Mader 의 차수 2k 정점과 Lovász 떼어내기로 하는 귀납 증명, 잘 균형 잡힌 방향
- [Chvátal–Erdős 정리](chvatal-erdos-theorem.md): 연결도가 독립수 이상이면 Hamilton 순환이 있다는 정리, 가장 긴 순환과 부채 보조정리

## 동형과 구별

먼저 읽을 갈래: 기본 구조. 시작 문서: [그래프 동형](graph-isomorphism.md).

- [그래프 동형](graph-isomorphism.md): 라벨을 잊은 동일성과 그 판정 문제
- [Color refinement](color-refinement.md): 1차원 Weisfeiler–Leman 알고리즘과 그 한계
- [그래프 신경망의 표현력](gnn-expressivity.md): 메시지 전달 신경망의 구별력이 색 세분과 같다

## 스펙트럼 그래프 이론

먼저 읽을 갈래: 기본 구조. 먼저 읽을 것: [고윳값](eigenvalues.md)(선형대수 개관), [유한 확률 공간](probability.md)(확률 개관), [회의 행렬](conference-matrices.md)(조합론 개관), [Ramsey 이론](ramsey-theory.md)(조합론 개관). 시작 문서: [그래프 Laplacian](graph-laplacian.md).

- [그래프 Laplacian](graph-laplacian.md): 차수행렬과 인접행렬의 차, 고윳값과 연결성분
  - [행렬-트리 정리](matrix-tree-theorem.md): 한 행과 열을 지운 Laplacian 의 행렬식이 신장트리의 개수라는 정리, 고윳값 곱으로 쓴 꼴, 유향 판본
  - [Tutte 그리기](tutte-embedding.md): 3-연결 평면 그래프의 한 면을 볼록 다각형에 고정하고 나머지 정점을 이웃의 평균에 놓는 직선 그림, Laplacian 연립방정식과 에너지 최소화, 엇갈림이 없고 면이 볼록하다는 Tutte 의 정리, 2-연결 그래프의 반례, 곡면 삼각망의 매개화. 기본 구조 갈래의 Steinitz 정리를 먼저 읽는다
    - [평균값 좌표](mean-value-coordinates.md): 다각형 안의 점을 꼭짓점의 가중 평균으로 쓰는 각의 절반 탄젠트 가중치, 조화함수의 평균값 성질에서 나온 유도, 일차 정확성, 볼록 다각형에서의 양수성, 가중 Tutte 그리기의 가중치. 복소해석 개관의 조화함수를 먼저 읽는다
    - [Maxwell–Cremona 대응](maxwell-cremona-correspondence.md): 평면 직선 그림의 평형 응력과 다면체 들어올림의 일대일 대응, 면 기울기의 차가 간선에 수직이라는 관계, 응력의 부호와 능선·골짜기, Tutte 그리기에서 Steinitz 정리로 가는 증명
  - [최소 이등분](minimum-bisection.md): 정점을 같은 수로 나누며 끊는 간선을 가장 적게 하는 나눔, NP 완전성, 둘째 고윳값의 하한 λ₂n/4 와 초입방체의 이등분 폭, Kernighan–Lin 맞바꾸기, 나무의 동적 계획법, 균형 절단의 O(log n) 근사. 흐름 갈래의 가장 희소한 절단을 먼저 읽는다
- [유효저항](effective-resistance.md): 간선을 저항으로 둔 회로의 두 정점 사이 저항, Laplacian 의 의사역행렬로 적은 값
  - [스펙트럼 희소화](spectral-sparsification.md): 유효저항에 비례한 표본추출로 이차형식을 보존하며 간선 수를 줄인다
- [Expander 그래프](expander-graphs.md): 성김과 강한 연결성의 공존
  - [Ramanujan 그래프의 명시적 구성](ramanujan-graphs.md): 스펙트럼 간극의 최적 경계를 달성하는 구성
- [초입방체 그래프](hypercube-graphs.md): 한 비트만 다른 이진 문자열을 이은 그래프, 반사 [Gray 부호](gray-code.md)의 Hamilton 순환, 지표 벡터로 얻는 고윳값 n − 2i, 간선 등주 부등식, 정점 절반 하나 더의 유도 부분그래프에서 최대 차수 √n
- [Petersen 그래프](petersen-graph.md): 다섯 원소의 두 원소 부분집합을 서로소일 때 이은 3-정규 그래프, 둘레 5 와 지름 2, 간선을 세 색으로 칠할 수 없고 Hamilton 순환이 없는 가장 작은 반례
- [강정칙 그래프](strongly-regular-graphs.md): 공통 이웃 수가 이웃 여부로만 정해지는 그래프, 인접행렬의 세 고윳값과 중복도의 정수성, 지름 2 의 Moore 그래프가 차수 2, 3, 7, 57 에서만 가능하다는 Hoffman–Singleton 정리, 회의 그래프와 회의 행렬
  - [Paley 그래프](paley-graphs.md): 유한체에서 차가 제곱수인 원소를 이은 자기 여그래프, 17 정점에서 얻는 R(4,4) ≥ 18, 회의 그래프의 매개변수와 [Gauss 합](gauss-sums.md)으로 얻는 고윳값, 클릭 수의 √q 상한, 간선의 고른 분포
    - [Paley 토너먼트](paley-tournaments.md): q≡3 mod 4 인 유한체에서 차가 제곱수인 방향으로 승패를 정한 토너먼트, 화살표를 옮기는 아핀 대칭, 두 팀을 함께 이기는 팀이 (q−3)/4 개인 이중 정칙성, 모든 k 팀을 이기는 팀이 있다는 Graham–Spencer 정리, 반대칭 Hadamard 행렬. 먼저 토너먼트를 읽는다
  - [우정 정리](friendship-theorem.md): 어느 두 정점에도 공통 이웃이 정확히 하나인 유한 그래프에 모든 정점과 인접한 정점이 있다는 정리, 풍차 그래프, 정칙성과 A² = (k−1)I + J 의 고윳값으로 하는 증명
  - [거리 정칙 그래프](distance-regular-graphs.md): 어느 정점에서 보아도 거리별 층과 층 사이 이웃 수가 같은 그래프, 교차 배열과 층의 크기, 거리 행렬의 점화식, 삼중대각 행렬로 얻는 d + 1 개의 고윳값과 Biggs 의 중복도 공식, 지름 3 이상의 Moore 그래프의 비존재
    - [Johnson 그래프](johnson-graphs.md): k 원소 부분집합을 원소 하나 바꾸기로 이은 그래프, 원소를 바꾸는 수로 정해지는 교차 배열, 고윳값 (k−j)(n−k−j)−j, [Kneser 그래프](kneser-graphs.md)와의 관계
      - [Grassmann 그래프](grassmann-graphs.md): 유한체 위 k 차원 부분공간을 교집합 차원으로 이은 그래프, Gauss 이항계수로 세는 정점, 1 차원 부분공간 수로 바꾼 교차 배열과 고윳값, q→1 에서 Johnson 그래프. 먼저 유한체를 읽는다
    - [Hamming 그래프](hamming-graphs.md): 길이 d 의 q 진 낱말을 한 자리 바꾸기로 이은 그래프, 완전그래프의 데카르트 곱, 교차 배열 (d−i)(q−1) 과 i, 고윳값 d(q−1)−qj, Doob 그래프와의 매개변수 공유. 먼저 초입방체 그래프를 읽는다
      - [Shrikhande 그래프](shrikhande-graph.md): 4×4 원환면 칸을 가로, 세로, 대각선으로 이은 srg(16,6,2,2), 이웃이 6 각형이라 H(2,4) 와 구별되는 공스펙트럼 쌍, Shrikhande 의 유일성 정리, Doob 그래프
        - [Doob 그래프](doob-graphs.md): Shrikhande 그래프와 K₄ 의 데카르트 곱, H(2m+n,4) 와 같은 교차 배열과 고윳값, 6 각형 m 개와 삼각형 n 개로 된 이웃, H(d,4) 의 교차 배열을 갖는 그래프는 Hamming 과 Doob 뿐이라는 Egawa 정리
- [Hoffman 비율 한계](hoffman-ratio-bound.md): 정칙 그래프의 독립수를 가장 큰 고윳값과 가장 작은 고윳값으로 막는 부등식, Petersen 그래프의 4

# 연관 문서

## 선수지식

- [집합](sets.md)

## 더 알아보기

- [그래프](graphs.md)
- [최소 신장트리](minimum-spanning-tree.md)
- [완벽그래프와 강한 완벽그래프 정리](perfect-graphs.md)

#graph_theory #combinatorics #algorithms #overview
