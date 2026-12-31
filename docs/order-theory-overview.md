# 순서 이론 개관

# 개요

**순서 이론(order theory)** 은 두 원소 가운데 어느 것이 앞서는지를 정하는 비교 관계 하나만 가진 구조를 다루는 분야다. 집합 $\lbrace 1\rbrace$ 과 $\lbrace 2\rbrace$ 는 어느 쪽도 다른 쪽을 포함하지 않고, $4$ 와 $6$ 은 어느 쪽도 다른 쪽을 나누지 않듯, 비교되지 않는 쌍이 있는 관계가 흔하다. 이런 관계를 점과 위아래 선으로 그리고, 가장 작은 위쪽 원소나 가장 큰 아래쪽 원소가 있는지를 따져 구조를 분류한다.

처음 읽는 사람은 [동치관계](equivalence-relations.md)에서 시작해 [부분순서](partial-orders.md)로 간다.

# 지도

```mermaid
graph TD
  SETS["집합"] --> REL["동치관계"]
  SETS --> OTO["순서 이론 개관"]
  REL --> PO["부분순서"]
  OTO --> PO
  OTO --> GC["Galois 연결"]
  PO --> LAT["순서론의 격자"]
  LAT --> BA["Boole 대수"]
  PO --> KS["직관주의 논리의 Kripke 의미론"]
  KS --> HA["Heyting 대수"]
  LAT --> HA
  PO --> GC
  PO --> DW["Dilworth 정리"]
  PO --> ORD["서수"]
  ORD --> AC["선택공리"]
  PO --> AC
  PO --> CAT["범주"]
  PO --> TS["위상정렬"]
  MAT["매칭"] --> DW
  GC --> DT["영역 이론"]
  GC --> AI["추상해석"]
  COMP["계산 가능성"] --> DT
  RICE["Rice 정리"] --> AI
  DT --> SP["최단경로"]
```

# 갈래

처음 읽는 사람은 순서의 기초, 격자와 논리의 대수, 수반과 고정점의 순서로 읽는다. 순서의 조합론, 집합론과의 접점, 범주론과의 접점은 이 분야 안에서는 순서의 기초만 앞서고 서로 독립이므로 어느 쪽을 먼저 읽어도 된다. 갈래마다 적힌 분야 밖 문서는 따로 읽는다.

## 순서의 기초

시작 문서: [동치관계](equivalence-relations.md).

- [동치관계](equivalence-relations.md) — 반사성, 대칭성, 추이성. 대칭성을 반대칭성으로 바꾸면 순서가 된다
- [부분순서](partial-orders.md) — 반사슬, 사슬, Hasse 도형, 상한과 하한, 극대원소와 최대원소의 구별
  - [위상정렬](topological-sort.md) — 유한 부분순서를 방향 비순환 그래프(directed acyclic graph, DAG)로 실현하고 선형 확장을 계산한다
  - [1/3–2/3 추측](one-third-two-thirds-conjecture.md) — 전순서가 아닌 유한 부분순서에 선형 확장의 1/3 이상 2/3 이하를 가르는 비교 불가능한 쌍이 있다는 추측, 세 원소 예의 등호, Kahn–Saks 의 3/11 경계와 로그 오목성, 폭 2 의 경우, 부분 정보 정렬의 비교 횟수

## 격자와 논리의 대수

먼저 읽을 갈래: 순서의 기초. 시작 문서: [순서론의 격자](order-lattices.md). 분야 밖 선수지식은 [직관주의](intuitionism.md)다.

- [순서론의 격자](order-lattices.md) — 순서 정의와 대수 정의의 동치, 분배격자와 모듈러 격자, Birkhoff 표현 정리
- [Boole 대수](boolean-algebras.md) — 보수를 가지는 분배 격자. Stone 표현 정리로 이 구조가 집합의 부분집합족으로 표현된다
- [Priestley 쌍대성](priestley-duality.md) — 유계 분배격자를 소 필터들의 순서 위상 공간으로 되찾는 쌍대 동치. 순서가 자명하면 Stone 쌍대성, 공간이 유한하면 Birkhoff 표현 정리
- [직관주의 논리의 Kripke 의미론](kripke-semantics.md) — 부분순서를 시간이나 정보의 증가로 읽는 모형
- [Heyting 대수](heyting-algebras.md) — 만남 연산의 오른쪽 수반으로 함의를 정의한 격자. 배중률은 Boole 대수일 때만 성립한다
- [Esakia 쌍대성](esakia-duality.md) — Heyting 대수를 열린닫힌 집합의 아래쪽 닫힘이 다시 열린닫힌 Priestley 공간으로 되찾는 쌍대 동치. 함의는 U 에서 V 를 뺀 집합의 아래쪽 닫힘의 여집합이다

## 수반과 고정점

먼저 읽을 갈래: 순서의 기초. 시작 문서: [Galois 연결](galois-connections.md). 분야 밖 선수지식은 [계산 가능성](computability.md), [Rice 정리](rice-theorem.md), [Lambda calculus](lambda-calculus.md)다.

- [Galois 연결](galois-connections.md) — 순서 보존 사상의 쌍과 Knaster–Tarski 고정점 정리
  - [Dedekind–MacNeille 완비화](dedekind-macneille-completion.md) — 상계의 하계로 돌아오는 집합을 원소로 삼아 부분순서를 가장 작은 완비 격자에 넣는 구성, 있던 상한과 하한의 보존, 유리수의 완비화
- [영역 이론](domain-theory.md) — 재귀 정의의 의미를 최소 고정점으로 주는 틀
  - [Scott 의 D∞ 모형](scott-d-infinity.md) — 자기 위의 연속 사상 공간과 동형인 완비 부분순서(complete partial order, cpo)를 역극한으로 만든 λ 항의 모형
  - [추상해석](abstract-interpretation.md) — 구체 의미론과 추상 영역을 Galois 연결로 잇고 과대근사의 건전성을 얻는다

## 순서의 조합론

먼저 읽을 갈래: 순서의 기초. 분야 밖 선수지식은 [볼록 다면체](convex-polytopes.md)와 [매칭](matchings.md)이다. 시작 문서: [Dilworth 정리](dilworth-theorem.md).

- [Dilworth 정리](dilworth-theorem.md) — 최소 사슬 덮개의 크기와 최대 반사슬의 크기가 같다는 최소최대 정리
  - [비교 가능성 그래프](comparability-graphs.md) — 비교되는 원소를 이은 그래프와 추이적 방향 주기, 클릭은 사슬이고 독립집합은 반사슬, Mirsky 정리와 Dilworth 정리로 본 완벽성, 추이적 방향 주기를 선형 시간에 주는 알고리즘, 구간 그래프의 Gilmore–Hoffman 특징
- [정렬 준순서](well-quasi-orders.md) — 모든 무한 수열에 앞 항이 뒤 항 이하인 쌍이 있는 준순서, 무한 감소열과 무한 반사슬이 없다는 동치 조건, Dickson 보조정리와 최소 나쁜 수열로 증명하는 Higman 보조정리, Kruskal 나무 정리
  - [Kruskal 나무 정리](kruskal-tree-theorem.md) — 뿌리 있는 유한 나무가 공통 조상을 지키는 매장으로 정렬 준순서라는 정리, Nash-Williams 의 최소 나쁜 수열 증명, 역수학의 체계 ATR₀(arithmetical transfinite recursion)에서 증명되지 않는 유한판, Γ₀ 와 TREE 함수
- [순서 다면체](order-polytope.md) — 순서를 지키는 0 과 1 사이 값 매김의 다면체, 위 집합인 꼭짓점, 선형 확장 수를 n! 로 나눈 부피, 순서 다항식을 한 칸 민 [Ehrhart 다항식](ehrhart-polynomial.md)과 사슬 다면체
  - [Stanley 부등식](stanley-inequality.md) — 원소 하나가 k 번째에 오는 선형 확장의 수가 로그 오목이라는 정리, 순서 다면체 단면의 혼합부피 표현과 Alexandrov–Fenchel 부등식, 단봉성, Shenfeld–van Handel 의 등호 조건. 분석 개관의 Alexandrov–Fenchel 부등식을 먼저 읽는다
- [Arrow 불가능성 정리](arrow-impossibility-theorem.md) — 후보가 셋 이상일 때 유권자의 전순서를 모아 사회의 약순서를 만드는 규칙이 Pareto 조건과 독립성을 만족하면 독재라는 정리, Condorcet 순환과 Borda 규칙, 중추 유권자 증명
- [May 정리](may-theorem.md) — 두 안의 투표에서 익명성, 중립성, 양의 반응성을 함께 만족하는 규칙이 다수결뿐이라는 정리, 세 조건의 독립성
- [Gibbard–Satterthwaite 정리](gibbard-satterthwaite-theorem.md) — 후보가 셋 이상인 전사적 투표 규칙이 거짓 신고로 조작될 수 없으면 독재라는 정리, Borda 규칙의 조작 예, Arrow 정리로의 환원, 단봉 선호의 중앙값 규칙과 무작위 규칙
- [중위 투표자 정리](median-voter-theorem.md) — 유권자 수가 홀수이고 선호가 단봉이면 봉우리의 중앙값이 모든 선택지를 다수결로 이긴다는 정리, 다수결의 추이성, 중앙값 규칙의 전략 저항성과 Moulin 의 특성화, Hotelling–Downs 모형
- [Kemeny 순위](kemeny-ranking.md) — 유권자 순위들과의 Kendall 거리 합이 가장 작은 순위, Condorcet 조건과 독립성 위반, Mallows 모형의 최대가능도, NP-어려움과 최소 되먹임 호 집합

## 집합론과의 접점

먼저 읽을 갈래: 순서의 기초. 분야 밖 선수지식은 [ZFC 공리계](zfc-axioms.md)다. 시작 문서: [서수](ordinals.md).

- [서수](ordinals.md) — 원소 관계로 정렬된 추이적 집합. 모든 정렬순서는 서수 하나와 동형이다
  - [Bourbaki–Witt 정리](bourbaki-witt-theorem.md) — 사슬 완비 부분순서집합의 팽창적 사상이 고정점을 갖는다는 정리, Hartogs 수까지의 초한 반복, 선택공리에서 Zorn 보조정리와 Hausdorff 극대 원리를 얻는 길
- [선택공리](axiom-of-choice.md) — 사슬마다 상계가 있으면 극대원소가 있다는 형태로 순서를 쓴다
  - [Szpilrajn 확장 정리](szpilrajn-extension-theorem.md) — 모든 부분순서가 선형 확장을 가진다는 정리, 비교되지 않는 한 쌍을 비교되게 하는 보조정리와 Zorn 보조정리, 선형 확장들의 교집합과 순서 차원
- [Tukey 순서](tukey-order.md) — 유향집합을 공종 사상과 비유계 사상으로 견주는 준순서, 공종도와 가법성의 보존, ω 와 ω₁ 의 비교 불가능, 기수 불변량 부등식의 틀

## 범주론과의 접점

먼저 읽을 갈래: 순서의 기초. 시작 문서: [범주](category.md).

- [범주](category.md) — 부분순서집합은 사상이 각 쌍마다 최대 하나인 범주다. 이런 범주는 일반적으로 준순서이고, 동형인 대상이 같을 때 부분순서다
- [수반](adjunctions.md) — Galois 연결을 사상의 집합 사이 전단사로 승격시킨 것

순서는 범주의 특수한 경우이기도 하다. 그 위의 수반이 Galois 연결이고 상한과 하한이 쌍대극한과 극한이다.

# 연관 문서

## 선수지식

- [집합](sets.md)

## 더 알아보기

- [부분순서](partial-orders.md)
- [Galois 연결](galois-connections.md)

#order_theory #logic #set_theory #overview
