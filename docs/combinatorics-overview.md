# 조합론 개관

# 개요

조합론(combinatorics)은 유한한 대상을 세고, 배열하고, 조건을 만족하는 배열이 존재하는지 묻는 분야다. 계단 $n$ 칸을 한 번에 한 칸이나 두 칸씩 오르는 방법의 수, 여섯 사람 가운데 서로 아는 세 사람이나 서로 모르는 세 사람이 반드시 있는지가 이 꼴의 물음이다. 작은 경우를 손으로 세어 규칙을 찾고, 그 규칙을 점화식이나 경우를 나눠 담는 논법으로 모든 $n$ 에 대해 증명한다.

처음 읽는 사람은 [셈의 기본 원리](counting-principles.md)에서 시작한다.

# 지도

```mermaid
graph TD
  CP["셈의 기본 원리"] --> IE["포함배제 원리"]
  CP --> PH["비둘기집 원리"]
  CP --> GF["생성함수"]
  CP --> BD["조합적 설계"]
  GF --> LM["Laplace 방법"] --> PT["분할수"]
  GF --> PT
  PT --> SF["대칭함수"] --> SP["Schur 다항식"]
  PT --> DR["Dyson 의 rank 와 crank"]
  GR["그래프"] --> MT["매칭"] --> DL["Dilworth 정리"]
  GR --> MD["Matroid"]
  GR --> TU["Turán 정리"] --> SZ["Szemerédi 정규성 보조정리"]
  PH --> RM["Ramsey 이론"] --> PM["확률적 방법"] --> ER["Erdős–Rényi 랜덤 그래프"]
  BD --> LS["Latin 방진"] --> FP["유한 사영평면"] --> ZK["Zarankiewicz 문제"]
  TU --> ZK
  RS["근계"] --> HW["최고무게 가군"] --> WC["Weyl 지표 공식"] --> SP
  SP --> LR["Littlewood–Richardson 규칙"]
  SPK["구 채우기"] --> NM["Niemeier 격자"]
  TS["theta 급수"] --> NM
```

# 갈래

처음 읽는 사람은 세기의 기초, 분할과 조합적 종, 매칭과 매트로이드, 극단 조합론의 순서로 읽는다. 설계와 접촉 구조, 확률적 방법과 무작위 구조는 극단 조합론 뒤에 오고, 위상적 조합론은 그 셋과 따로 읽어도 된다. 대수적 조합론은 분할수와 대칭함수를 읽은 뒤에, 격자와 부호는 생성함수와 theta 급수를 읽은 뒤에 온다.

## 세기의 기초

먼저 읽을 것: [집합](sets.md). 시작 문서: [셈의 기본 원리](counting-principles.md).

- [셈의 기본 원리](counting-principles.md): 합 법칙, 곱 법칙, 이중 계산, 전단사 논법
  - [포함배제 원리](inclusion-exclusion.md): 조건을 어기는 경우를 번갈아 더하고 빼서 세는 공식
  - [Burnside 보조정리](burnside-lemma.md): 궤도의 개수를 군 원소별 고정점 개수의 평균으로 세는 식
  - [Pólya 세기 정리](polya-enumeration.md): 대칭을 같은 것으로 보았을 때 색칠의 개수를 주는 순환 지표
  - [Lyndon 단어](lyndon-words.md): 모든 진짜 순환 이동보다 사전순으로 작은 문자열, Möbius 반전으로 얻는 개수와 Chen–Fox–Lyndon 분해, Duval 알고리즘
- [Thue–Morse 수열](thue-morse-sequence.md): 이진 숫자 합의 짝홀로 정한 0 과 1 의 수열, 겹침과 세제곱이 없다는 Thue 정리, 세 글자의 제곱 없는 수열, 거듭제곱 합을 맞추는 Prouhet 분할, 2-자동 수열과 Mahler 의 초월성
- [비둘기집 원리](pigeonhole-principle.md): 상자보다 물건이 많으면 두 개가 같은 상자에 들어간다
- [마방진](magic-squares.md): 행, 열, 대각선의 합이 같은 배열, 마방진 상수 n(n² + 1)/2, 크기 2 가 없는 까닭과 크기 3 의 가운데 5, 홀수 크기를 대각선 방향으로 채우는 방법
- [Josephus 문제](josephus-problem.md): 원에서 k 번째 사람을 차례로 뺄 때 남는 자리, 절반 크기 원으로 줄이는 점화식과 이진법 한 자리 회전
- [하노이의 탑](tower-of-hanoi.md): 기둥 세 개로 원판 탑을 옮기는 최소 횟수 2ⁿ − 1, 가장 큰 원판이 움직이는 순간으로 쪼개는 점화식, 수마다 움직이는 원판과 Gray 부호, 네 기둥의 Frame–Stewart 알고리즘
- [Nicomachus 정리](nicomachus-theorem.md): 1 부터 n 까지의 세제곱의 합이 삼각수 Tₙ 의 제곱이라는 정리, 이웃한 삼각수의 제곱의 차로 하는 귀납 증명, 세제곱을 연속한 홀수의 묶음으로 쓰는 셈, 격자의 직사각형 Tₙ² 개
- [완전 셔플](faro-shuffle.md): 카드를 반으로 나눠 번갈아 끼우면 자리가 두 배의 나머지로 옮겨 가서, 처음 순서로 돌아오는 횟수가 2 의 위수다. 52 장은 바깥 셔플 8 번, 안쪽 셔플 52 번, 이진수로 맨 위 카드 옮기기. 대칭군(추상대수 개관)과 Fermat 소정리와 Euler 정리(정수론 개관)를 먼저 읽는다
- [Gilbreath 섞기](gilbreath-shuffle.md): 위의 몇 장을 내려놓아 뒤집은 더미와 남은 묶음을 riffle 섞기로 합치면, 번갈아 놓인 두 색이 두 장씩 짝을 이룬다. 앞부분이 모두 연이은 수인 순열 2ⁿ⁻¹ 개. 대칭군(추상대수 개관)을 먼저 읽는다
- [읽고 말하기 수열](look-and-say-sequence.md): 앞 항의 숫자를 "몇 개의 무엇" 으로 읽어 다음 항을 만드는 수열, 1 에서 시작하면 숫자가 1, 2, 3 뿐인 까닭, 92 원소로 갈라지는 우주론 정리, 길이 증가율인 Conway 상수 1.3035…. Perron–Frobenius 정리(선형대수 개관)를 먼저 읽는다
  - [Kolakoski 수열](kolakoski-sequence.md): 덩어리 길이의 열이 자기 자신인 1 과 2 의 수열, 앞의 항을 읽으며 덩어리를 붙이는 생성 절차, 1,1,1 과 1,2,1,2,1 이 나오지 않는 까닭, 1 의 밀도가 1/2 인지 열려 있다는 것과 위 밀도 상한 0.500080, 천만 항까지의 비율
- [Conway 병사 놀이](conways-soldiers.md): 가로선 아래 병사가 서로 뛰어넘어 위로 올라가는 놀이, 첫째부터 셋째 줄에 드는 병사 2, 4, 8, 황금비의 역수로 매긴 무게가 뜀으로 늘지 않아 다섯째 줄에 닿지 못하는 증명, 대각선 뜀의 여덟째 줄. 해석 개관의 기하급수를 먼저 읽는다
- [Langford 짝짓기](langford-pairing.md): 두 k 사이에 수 k 개가 오게 1, 1, …, n, n 을 늘어놓는 배열, 자리 번호의 합으로 보이는 n ≡ 0, 3 (mod 4) 조건, 배열의 수 표, 정확 덮개 문제로 바꾼 꼴, Skolem 수열. 정수론 개관의 정수의 합동을 먼저 읽는다
- [Van Eck 수열](van-eck-sequence.md): 다음 항에 지금 항이 지난번에 나온 자리까지의 거리를 적는 수열, 0 이 새 값의 표시인 까닭, 0 이 무한히 많아 유계가 아니라는 것, 이웃한 두 항으로 (1,1) 과 (v,v+1) 이 나오지 않는 귀납 증명
- [Recamán 수열](recaman-sequence.md): 뒤로 갈 수 있으면 n 만큼 뒤로, 아니면 앞으로 가는 수열, 항의 크기가 n(n + 1)/2 이하라는 귀납 증명, 처음 반복되는 42 와 아직 나오지 않은 852655
- [Ulam 수](ulam-numbers.md): 앞의 서로 다른 두 항의 합으로 쓰는 방법이 하나뿐인 다음 수를 덧붙이는 수열, 마지막 두 항의 합으로 보이는 다음 항의 존재와 U(n) ≤ U(n−1) + U(n−3), 밀도 0.074 정도로 보이는 것과 0 이라는 추측, 가장 큰 쪽을 고르면 나오는 Fibonacci 수
- [생성함수](generating-functions.md): 수열을 멱급수의 계수로 두어 점화식을 함수의 식으로 바꾼다
  - [Catalan 수](catalan-numbers.md): 괄호 배열, 이진트리, 다각형의 삼각분할을 한꺼번에 세는 수열
    - [Conway–Coxeter 프리즈](conway-coxeter-friezes.md): 끝 줄이 1 이고 마름모마다 ad − bc = 1 인 양의 정수 띠, 다각형 삼각분할의 꼭짓점별 삼각형 수로 시작한 띠만 닫힌다는 Conway–Coxeter 정리, quiddity 수열의 합 3n − 6, 주기와 미끄럼 대칭
    - [Motzkin 수](motzkin-numbers.md): 원 위의 점을 교차하지 않는 현으로 잇는 방법의 수, 제자리 걸음을 더한 Motzkin 경로와의 일대일 대응, 첫 걸음으로 나눈 점화식과 생성함수, Catalan 수와의 두 합 공식, 3ⁿ 정도의 증가
    - [Schröder 수](schroder-numbers.md): 북동쪽 걸음을 더해 대각선을 넘지 않는 격자 경로의 수, 생성함수 (1 − x − √(1 − 6x + x²))/(2x), D 를 지워 얻는 Catalan 수와의 합 공식, 작은 Schröder 수, 분리 가능 순열
  - [Lagrange 반전 공식](lagrange-inversion.md): $w=z\varphi(w)$ 의 해의 계수를 $\varphi$ 의 거듭제곱에서 읽는 공식
  - [Laplace 방법](laplace-method.md): 적분의 점근을 최대점 근처의 Gauss 근사로 구하는 방법
  - [Sicherman 주사위](sicherman-dice.md): 면이 1, 2, 2, 3, 3, 4 와 1, 3, 4, 5, 6, 8 인 주사위 한 쌍이 보통 주사위와 같은 합의 분포를 내는 까닭, 생성다항식 x(1 + x)(1 + x + x²)(1 − x + x²) 의 인수를 두 주사위에 나누는 방법이 둘뿐인 것
- [선형 점화식](linear-recurrences.md): 앞 몇 항의 상수배 합으로 정한 수열, 특성다항식의 근으로 쓴 일반항 3ⁿ − 2ⁿ, 중근, 동반행렬의 거듭제곱, 유리 생성함수, Skolem–Mahler–Lech 정리
- [Fibonacci 수](fibonacci-numbers.md): 두 앞 항의 합으로 정해지는 수열, Binet 공식과 Cassini 항등식, Zeckendorf 정리와 최대공약수 성질
  - [Lucas 수열](lucas-sequences.md): 앞 두 항의 일차결합으로 다음 항을 만드는 두 수열 U, V, 배수 공식과 최대공약수 성질, 소수 법의 합동, [Lucas–Lehmer 판정](lucas-lehmer-test.md)과 [Pell 방정식](pell-equation.md)
  - [Pisano 주기](pisano-period.md): Fibonacci 수를 n 으로 나눈 나머지의 주기, 첫 영점과의 비 1·2·4, 소수 법에서 p − 1 과 2(p + 1) 을 나누는 성질, π(n) ≤ 6n
  - [Hofstadter Q 수열](hofstadter-q-sequence.md): 앞 두 항의 값만큼 거슬러 올라간 두 항을 더하는 수열, 모든 항이 정해지는지 알려지지 않은 것과 계산으로 확인한 범위, 항상 정해지는 Hofstadter–Conway 수열의 귀납 증명과 a(n)/n → 1/2
- [Perrin 수](perrin-numbers.md): 3, 0, 2 에서 시작해 P(n) = P(n − 2) + P(n − 3) 으로 이어지는 수열, 세 근의 거듭제곱 합으로 보이는 소수 p 의 P(p) 나누어떨어짐, 가장 작은 Perrin 유사소수 271441 = 521², 행렬 거듭제곱으로 P(n) mod n 을 구하는 판정, 순환 그래프의 극대 독립집합. 정수론 개관의 Fermat 소정리를 먼저 읽는다
  - [Padovan 수열](padovan-sequence.md): 1, 1, 1 에서 시작하는 같은 점화식의 수열, 길이 2 와 3 인 조각으로 띠를 채우는 방법의 수, P(n) = P(n − 1) + P(n − 5) 와 합 공식 P(n + 5) − 2, 플라스틱 비, 경로 그래프의 극대 독립집합

## 분할과 조합적 종

먼저 읽을 갈래: 세기의 기초. 먼저 읽을 것: [격자](lattices.md), [모듈러 형식](modular-forms.md)(정수론 개관). 시작 문서: [Stirling 수](stirling-numbers.md).

- [Stirling 수](stirling-numbers.md): 집합 분할과 순열의 순환을 세는 두 종류의 수, 거듭제곱과 내림 계승의 기저 변환
- [Bell 수](bell-numbers.md): 집합 분할 전체의 개수, 지수생성함수와 Dobinski 공식
  - [비교차 분할](noncrossing-partitions.md): 원 위의 현이 교차하지 않는 분할, Catalan 수와 자유 누적량
- [분할수](partitions.md): 자연수를 순서 없는 자연수의 합으로 쓰는 방법의 개수, 오각수 정리와 Hardy–Ramanujan 점근
  - [Rogers–Ramanujan 항등식](rogers-ramanujan-identities.md): 이웃한 부분의 차이가 2 이상인 분할과 5 로 나눈 나머지가 1, 4 인 부분만 쓰는 분할의 개수가 같다는 두 등식
    - [Bailey 보조정리](bailey-lemma.md): 급수와 곱의 항등식 하나에서 새 항등식을 만드는 변환, 오각수 정리에서 Rogers–Ramanujan 항등식과 Andrews–Gordon 항등식으로 가는 사슬
- [조합적 종](combinatorial-species.md): 구조를 배정하는 규칙의 합, 곱, 합성이 지수생성함수의 연산이 된다
- [분자종](molecular-species.md): 합으로 쪼갤 수 없는 종은 $X^n/H$ 뿐이고 모든 종이 그 합으로 유일하게 분해된다
- [가상 종](virtual-species.md): 분자종의 계수를 정수로 넓힌 환, 가역원과 종의 등식 풀이

## 매칭과 매트로이드

먼저 읽을 갈래: 세기의 기초. 먼저 읽을 것: [그래프](graphs.md), [평면 그래프](planar-graphs.md)(그래프 이론 개관). 시작 문서: [매칭](matchings.md).

- [매칭](matchings.md): 끝점을 공유하지 않는 간선의 모임, 이분 그래프가 완전 매칭을 갖는 조건
  - [이차 할당 문제](quadratic-assignment-problem.md): 시설 쌍의 오가는 양과 장소 사이 거리의 곱의 합을 최소화하는 배치, 외판원 문제를 포함하는 NP-난해성과 근사 불가능성, 할당 문제로 얻는 Gilmore–Lawler 하한. 할당 문제(그래프 이론 개관)를 먼저 읽는다
- [영구식](permanent.md): 부호 없는 행렬식, 이분 그래프의 완전 매칭 수와 Ryser 공식, 계산의 #P-완전성과 하한·상한
  - [Kasteleyn 정리](kasteleyn-theorem.md): 평면 그래프의 Kasteleyn 방향과 Pfaffian 으로 완전 매칭 수를 다항시간에 센다. 도미노 덮기의 곱 공식
  - [Hafnian](hafnian.md): 대칭행렬의 성분을 둘씩 짝지은 곱을 모든 짝짓기에 대해 더한 값, 일반 그래프의 완전 매칭 수, 영구식을 특수한 경우로 갖는 #P-완전성, 정규분포의 적률을 주는 Isserlis 정리
  - [Brègman 부등식](bregman-inequality.md): 0-1 행렬의 영구식이 행 합 r 마다 (r!)^(1/r) 을 곱한 값 이하라는 부등식, 무작위 행 순서와 엔트로피로 하는 Radhakrishnan 의 증명, 정칙 이분 그래프의 완전 매칭 수
    - [Kahn–Lovász 정리](kahn-lovasz-theorem.md): 일반 그래프의 완전 매칭 수가 정점마다 (d!)^(1/2d) 를 곱한 값 이하라는 정리, 완전 매칭 순서쌍과 짝수 순환 순열의 대응으로 얻는 pm² ≤ perm A, 완전 이분 그래프의 서로소 합에서의 등호
  - [Birkhoff–von Neumann 정리](birkhoff-von-neumann-theorem.md): 행과 열의 합이 1 인 음이 아닌 행렬이 순열행렬의 볼록 결합이라는 정리, Hall 조건으로 순열을 하나씩 빼는 증명, Birkhoff 다면체의 꼭짓점과 차원, 배정 문제
  - [다수화](majorization.md): 큰 몫부터 더한 부분합으로 두 벡터의 고르기를 비교하는 순서, 이중 확률 행렬과 볼록함수로 하는 Hardy–Littlewood–Pólya 정리, 대각 성분이 고윳값에 다수화된다는 Schur 정리
    - [Schur–Horn 정리](schur-horn-theorem.md): 고윳값이 정해진 실대칭 행렬의 대각 성분 전체가 고윳값 벡터의 순열 다면체라는 정리, 직교 확률 행렬, Ky Fan 최대 원리, Kostant 와 Atiyah–Guillemin–Sternberg 의 볼록성 정리
    - [Muirhead 부등식](muirhead-inequality.md): 지수가 다수화로 비교되는 두 대칭합의 대소, 두 좌표의 인수분해와 T-변환 증명, 역의 성립과 산술-기하 평균 부등식
      - [Schur 부등식](schur-inequality.md): 세 수의 차의 곱에 거듭제곱을 곱한 합이 음수가 아니라는 부등식, 가장 큰 두 항을 묶는 증명과 p³-4pq+9r 꼴
  - [van der Waerden 부등식](van-der-waerden-inequality.md): 행과 열의 합이 1 인 행렬의 영구식이 n!/nⁿ 이상이라는 부등식, 다항식의 용량과 실안정 다항식으로 하는 Gurvits 의 증명, 정칙 이분 그래프의 완전 매칭 수와 Latin 방진 수의 하한
  - [혼합 판별식](mixed-discriminants.md): 행렬 n 개를 섞은 행렬식에서 각 행렬을 한 번씩 쓴 계수, 대각행렬에서 영구식이 되는 것, Alexandrov 부등식, 이중 확률 조의 하한 n!/nⁿ 에 대한 Bapat 추측과 Gurvits 의 증명
- [Matroid](matroids.md): 벡터의 일차독립과 그래프의 순환 없음을 한 공리계로 묶고 [탐욕 알고리즘](greedy-algorithms.md)이 통하는 범위를 정한다
  - [완벽그래프와 강한 완벽그래프 정리](perfect-graphs.md): 모든 유도 부분그래프에서 채색수와 클릭수가 같은 그래프의 분류
  - [Lorentzian 다항식](lorentzian-polynomials.md): 계수가 음이 아니고 2 차 편도함수의 Hesse 행렬이 양의 고윳값을 많아야 하나 갖는 동차다항식, 두 변수에서의 초 로그 오목성, 부피 다항식과 기저 생성다항식, Mason 추측
  - [Heron–Rota–Welsh 추측](heron-rota-welsh-conjecture.md): matroid 특성다항식 계수의 로그 오목성, 채색 다항식과 축소 특성다항식, matroid 의 Chow 환에서 증명한 Hodge–Riemann 관계, Read 추측과 초평면 배열의 Betti 수
  - [이진 matroid](binary-matroids.md): 두 원소 체 위에서 표현되는 matroid, U₂,₄ 마이너와 회로·쌍대회로의 짝수 교차로 하는 판정, 기본 회로로 정해지는 표준 표현, 순환 공간과 이진 선형 부호
    - [정칙 matroid](regular-matroids.md): 모든 체 위에서 표현되는 matroid, 완전 단일모듈 행렬과 Fano matroid 로 하는 Tutte 의 특성화, 그래프와 쌍대그래프 matroid, Seymour 분해 정리, 행렬식으로 하는 기저 세기
  - [삼진 matroid](ternary-matroids.md): 세 원소 체 위에서 표현되는 matroid, U₂,₅, U₃,₅, F₇ 과 그 쌍대를 금지 마이너로 하는 Reid–Bixby–Seymour 정리, 표현의 유일성, 이진이면서 삼진인 것과 정칙의 동치, Rota 추측
  - [유향 matroid](oriented-matroids.md): 점 배치에서 세 점의 방향 부호만 남긴 구조, 교대성과 세 항 Grassmann–Plücker 조건, 행렬식으로 얻는 실현, 실현할 수 없는 Pappus 반례, 의사직선 배열로 나타내는 Folkman–Lawrence 정리, 실현 판정이 다항식 연립의 실수해 판정만큼 어렵다는 Mnëv 보편성 정리. 선형대수 개관의 행렬식을 먼저 읽는다
- [Matroid 합 정리](matroid-union.md): 여러 matroid 의 독립집합을 합친 집합들의 계수 공식, 겹치지 않는 기저 k 개와 독립집합 k 개로 덮기의 판정, Nash-Williams–Tutte 정리와 수목도
  - [Shannon 전환 게임](shannon-switching-game.md): 간선을 차지하는 사람과 지우는 사람이 두 단자의 연결을 다투는 게임, 간선을 공유하지 않는 신장트리 두 개로 판정하는 Lehman 정리와 Bridg-It
  - [Matroid 교집합 정리](matroid-intersection.md): 두 matroid 의 공통 독립집합의 최대 크기를 주는 최소최대 공식, 쌍대와의 합으로 하는 증명과 증가 경로 알고리즘, König 정리와 무지개 신장트리

## 극단 조합론

먼저 읽을 갈래: 매칭과 매트로이드. 먼저 읽을 것: [초입방체 그래프](hypercube-graphs.md)(그래프 개관), [Hilbert 함수](hilbert-functions.md), [Hilbert syzygy 정리](hilbert-syzygy-theorem.md)(추상대수 개관), [순환 다면체](cyclic-polytopes.md), [면 격자](face-lattice.md)(최적화 개관). 시작 문서: [Ramsey 이론](ramsey-theory.md).

- [Ramsey 이론](ramsey-theory.md): 충분히 큰 구조를 색칠하면 단색 부분구조가 강제된다
  - [Hindman 정리](hindman-theorem.md): 유한합이 단색인 무한집합의 존재, 멱등 초필터로 넘는 증명
    - [중심 집합](central-sets.md): 극소 멱등 초필터에 든 집합, 색칠마다 한 색이 중심 집합이라는 분할 정칙성, Furstenberg 의 중심 집합 정리, 한 색 안에서 함께 나오는 유한합 집합과 긴 등차수열과 열 조건을 만족하는 방정식계의 해, 동역학적 정의
  - [Erdős–Szekeres 볼록 다각형 문제](erdos-szekeres-convex-polygons.md): 일반 위치 점에서 볼록 n 각형을 강제하는 점의 수, 컵과 캡의 정리와 이항계수 상한, 2ⁿ⁻² 개 점의 하한 구성
- [van der Waerden 정리](van-der-waerden-theorem.md): 정수를 유한 색으로 칠하면 임의 길이의 단색 등차수열이 생긴다는 정리, 블록 무늬로 하는 길이 3 의 증명과 Gowers 상한, Szemerédi 정리와 Hales–Jewett 정리
  - [Hales–Jewett 정리](hales-jewett-theorem.md): 단어의 자리만으로 정의한 조합적 직선이 충분히 큰 차원의 모든 유한 색칠에서 단색으로 나온다는 정리, van der Waerden 정리와 Gallai 정리를 따름정리로 주고 밀도판은 Furstenberg–Katznelson
  - [Rado 정리](rado-theorem.md): 선형 방정식계가 분할 정칙인 것과 계수 행렬의 열 조건이 동치라는 정리, p 진법 끝자리 칠하기로 보이는 필요조건과 van der Waerden 정리로 보이는 충분조건
- [Turán 정리](turan-theorem.md): $K_{r+1}$ 을 포함하지 않는 그래프의 최대 간선 수와 그 값을 주는 Turán 그래프
- [Szemerédi 정규성 보조정리](szemeredi-regularity-lemma.md): 조각 쌍마다 간선 밀도가 고른 분할의 존재, 삼각형 제거 보조정리와 길이 3 등차수열의 Roth 정리
  - [Erdős–Stone 정리](erdos-stone-theorem.md): 금지 부분그래프의 극단 간선 수가 그 그래프의 채색수로 정해진다
    - [초그래프 Turán 문제](hypergraph-turan-problem.md): 세 점 묶음에서 금지 모양을 피하는 최대 간선 비율, 평균 논법으로 얻는 Turán 밀도의 존재, k 분할 가능성과 밀도 0, Turán 의 세 덩어리 구성과 5/9, Fano 평면의 3/4, 도약하지 않는 값, 깃발 대수의 상한
  - [안정 정규성 보조정리](stable-regularity-lemma.md): 큰 반그래프가 없는 그래프에서 정규가 아닌 쌍이 없고 조각 수가 1/ε 의 다항식이며 밀도가 0 이나 1 에 가까운 분할, 반그래프가 정규가 아닌 쌍을 강제하는 예. 기초 개관의 안정 이론을 먼저 읽는다
- [Szemerédi 정리](szemeredi-theorem.md): 양의 상밀도를 갖는 정수 집합이 모든 길이의 등차수열을 포함한다는 정리, 조합적·에르고딕·Fourier·초그래프 제거의 네 증명과 길이 3 의 Behrend 하한과 Kelley–Meka 상한
- [등차수열의 Roth 정리](roth-theorem-arithmetic-progressions.md): 밀도 양수인 집합이 길이 3 의 등차수열을 포함한다는 정리, Fourier 계수로 세는 공식과 밀도 증가 논법, F₃ⁿ 판본의 Meshulam 상한, Behrend 구성과 상한의 변천
  - [Gowers 균등 노름](gowers-norms.md): 평행체 꼭짓점에서의 곱을 평균한 노름, 길이 k 등차수열 개수를 제어하는 일반화 von Neumann 정리와 역정리, Gowers 의 Szemerédi 정리 상한
  - [Ruzsa–Szemerédi 문제](ruzsa-szemeredi-problem.md): 간선마다 삼각형이 하나인 그래프의 간선 수, 제거 보조정리로 얻는 o(n²) 상한과 Behrend 구성의 하한, [Roth 정리](roth-theorem.md)의 유도와 성질 검사의 하한
    - [Ajtai–Szemerédi 모서리 정리](corners-theorem.md): 밀도 양수인 격자점 집합이 (x,y), (x+d,y), (x,y+d) 꼴의 세 점을 포함한다는 정리, 가로줄·세로줄·대각선 그래프로 하는 Solymosi 의 증명, Roth 정리의 유도, Behrend 하한과 Shkredov 상한
      - [다차원 Szemerédi 정리](multidimensional-szemeredi-theorem.md): 상밀도가 양수인 격자점 집합이 모든 유한 모양의 닮은꼴을 포함한다는 정리, Furstenberg–Katznelson 의 에르고드 증명과 초그래프 제거 증명, 밀도 Hales–Jewett 정리와의 관계
  - [Bohr 집합](bohr-sets.md): 주파수 몇 개의 파동이 모두 1 에 가까운 원소의 집합, 크기의 하한과 배증, 안에 든 일반화 등차수열, Bourgain 의 정칙 Bohr 집합
- [Freiman 정리](freiman-theorem.md): 배증 상수가 작은 정수 집합이 저차원 일반화 등차수열에 포함된다는 정리, Plünnecke–Ruzsa 부등식과 덮기 보조정리와 Bogolyubov 보조정리를 쓰는 Ruzsa 의 증명, 다항 Freiman–Ruzsa 추측
  - [Balog–Szemerédi–Gowers 정리](balog-szemeredi-gowers.md): 덧셈 에너지가 큰 집합이 합집합이 작은 큰 부분집합을 포함한다는 정리, 인기 있는 합의 그래프에서 길이 3 경로를 세는 Gowers 의 증명
- [그래폰](graphons.md): 조밀 그래프 열의 극한인 대칭 가측함수, cut 거리와 그래폰 공간의 콤팩트성
- [Sidorenko 추측](sidorenko-conjecture.md): 이분그래프의 준동형 밀도를 무작위 그래프가 최소화한다는 추측, 나무와 짝수 사이클에서의 증명
  - [공통 그래프](common-graphs.md): 단색 사본의 밀도 합을 무작위 색칠이 최소화하는 그래프, Goodman 정리와 $K_4$ 의 반례
- [Dilworth 정리](dilworth-theorem.md): 부분순서의 최소 사슬 덮개 크기가 최대 반사슬 크기와 같다
- [Sperner 정리](sperner-theorem.md): 부분집합 격자의 최대 반사슬과 LYM(Lubell–Yamamoto–Meshalkin) 부등식
  - [Littlewood–Offord 문제](littlewood-offord.md): 부호를 바꿔 더한 값이 한 점에 몰리는 정도의 상한
  - [Kruskal–Katona 정리](kruskal-katona-theorem.md): k 집합 m 개의 그림자 크기의 최솟값, 이항 전개와 쌍대사전식 순서, 단체 복합체의 면의 수
    - [Harper 정리](harper-theorem.md): 초입방체에서 크기가 같은 정점 집합 가운데 Hamming 공이 정점 경계를 가장 작게 둔다는 정리, 단체 순서와 측도의 집중
    - [Macaulay 정리](macaulay-theorem.md): 동차 아이디얼로 나눈 다항식환에서 차수마다 남는 단항식 수의 증가 한계, Macaulay 전개와 사전식 아이디얼, Gotzmann 지속 정리
      - [Green 초평면 제한 정리](green-hyperplane-restriction.md): 일반적인 일차식으로 나눈 몫의 Hilbert 함수 상한을 Macaulay 전개의 위 숫자에서 1 을 빼 적는 정리, 곱셈 완전열로 다시 얻는 Macaulay 정리와 Gotzmann 지속 정리
      - [Stanley–Reisner 환](stanley-reisner-rings.md): 면이 아닌 꼭짓점 집합의 곱을 0 으로 둔 몫환, 면의 수로 정해지는 Hilbert 급수와 h 벡터, Cohen–Macaulay 복합체의 h 벡터에 대한 Stanley 정리와 Reisner 판정법
        - [껍질 벗기기 가능성](shellability.md): 새 극대면이 앞의 것들과 한 차원 낮은 면들을 따라 만나는 순서, 제한의 크기로 세는 h 벡터, 구면의 한 점 합인 호모토피 유형과 Cohen–Macaulay 성질, 다면체 경계에 대한 Bruggesser–Mani 정리와 Dehn–Sommerville 관계식
          - [꼭짓점 분해 가능성](vertex-decomposability.md): 꼭짓점을 지운 부분과 링크로 되풀이해 나누는 성질, shellable 이라는 것과 쌍대 그래프 지름의 n − D 상한, [Hirsch 추측](hirsch-conjecture.md)과 matroid 독립 복합체
        - [Hochster 공식](hochster-formula.md): 최소 자유 분해의 Betti 수를 꼭짓점 부분집합으로 제한한 복합체의 축약 호몰로지로 적는 공식, Koszul 복합체로 보는 증명, 표수에 따른 차이, Alexander 쌍대로 선형 분해와 Cohen–Macaulay 성질을 잇는 Eagon–Reiner 정리
        - [g 정리](g-theorem.md): 단체 다면체의 h 벡터가 대칭이고 g 벡터가 M 수열인 것으로 면의 수를 특성화하는 정리, 강한 Lefschetz 성질로 보이는 필요성과 Billera–Lee 의 구성
          - [하계 정리](lower-bound-theorem.md): 꼭짓점이 n 개인 단체 다면체의 면의 수가 쌓은 다면체의 수 이상이라는 Barnette 정리, 4 차원의 4n − 10 개 모서리, 등호와 쌓은 다면체, h₁ ≤ h₂ 꼴, 자유도를 세는 Kalai 의 강성 증명
    - [대수적 이동](algebraic-shifting.md): 외대수의 일반적인 기저로 단체 복합체를 면의 수와 환원 Betti 수가 같은 이동된 복합체로 바꾸는 방법, 이동된 복합체에서 Betti 수를 면의 셈으로 읽는 Kalai 정리, 대칭 대수적 이동
- [Erdős–Ko–Rado 정리](erdos-ko-rado.md): 서로 만나는 $k$ 집합족의 최대 크기, Katona 의 순환 배열 세기
  - [Frankl–Wilson 정리](frankl-wilson-theorem.md): 교집합 크기가 법 p 로 s 가지 값만 갖는 k 균등족이 C(n, s) 개 이하라는 정리, 다항식의 일차독립성 증명, 단위 거리 그래프의 채색수와 Borsuk 추측의 반례와 명시적 Ramsey 그래프
- [해바라기 보조정리](sunflower-lemma.md): 원소가 k 개 이하인 집합이 k!(p − 1)ᵏ 개보다 많으면 교집합이 모두 같은 집합 p 개가 있다는 Erdős–Rado 상한, 귀납과 비둘기집 원리의 증명과 해바라기 추측
- [캡 집합](cap-sets.md): 한 직선 위의 세 점이 없는 F₃ⁿ 의 부분집합, 조각 계수와 다항식 차수 세기로 얻는 Ellenberg–Gijswijt 의 2.756ⁿ 상한
- [조합적 영점 정리](combinatorial-nullstellensatz.md): 격자 위에서 다항식이 모두 0 이 될 수 없는 최고차 단항식 조건, Cauchy–Davenport 정리와 Chevalley 정리와 Erdős–Ginzburg–Ziv 정리의 증명
  - [Davenport 상수](davenport-constant.md): 유한 Abel 군의 원소열이 반드시 영합 부분열을 가지는 길이의 문턱, 순환군과 기본 Abel p 군의 값, 아래 한계 D*(G)
  - [Kneser 덧셈 정리](kneser-addition-theorem.md): Abel 군의 합집합 크기 하한 |A+H|+|B+H|−|H|, 합집합을 그대로 두는 부분군 H, Dyson e-변환 귀납, Cauchy–Davenport 정리와 주기성, Vosper 정리와 Kemperman 구조 정리
- [유한체 Kakeya 집합](finite-field-kakeya-sets.md): 모든 방향의 직선을 포함하는 Fqⁿ 의 부분집합, 다항식 방법으로 얻는 Dvir 의 qⁿ/n! 하한
- [Gray 부호](gray-code.md): 이웃한 두 수가 한 비트만 다르게 적은 목록, 반사 구성과 g = k ⊕ (k ≫ 1), 복호, 바뀌는 비트의 위치, 부분집합과 순열의 Gray 부호

## 설계와 접촉 구조

먼저 읽을 갈래: 극단 조합론. 먼저 읽을 것: [Kronecker 곱](kronecker-product.md)(선형대수 개관), [Lagrange 네 제곱수 정리](four-squares-theorem.md)(정수론 개관), [직교다항식](orthogonal-polynomials.md)(해석 개관). 시작 문서: [조합적 설계](block-designs.md).

- [조합적 설계](block-designs.md): 원소쌍이 고르게 나타나는 블록족, Fisher 부등식
  - [Hadamard 행렬](hadamard-matrices.md): 성분이 ±1 이고 행이 직교하는 행렬, 차수가 4 의 배수라는 조건, Hadamard 부등식, Sylvester 구성과 Paley 구성, Hadamard 설계
    - [회의 행렬](conference-matrices.md): 대각이 0 이고 나머지가 ±1 인 직교 행렬, q≡1 (mod 4) 의 Paley 구성, 두 배 늘리기로 얻는 Hadamard 행렬, 차수의 조건과 등각 직선
      - [등각 직선](equiangular-lines.md): 어느 두 직선의 각도 같은 원점 직선족, Seidel 행렬과 Gram 판정, 대칭행렬 공간의 차원으로 얻는 Gerzon 상한 d(d+1)/2, 대각합으로 얻는 상대 상한, 직선이 2d 개를 넘을 때 각의 코사인의 역수가 홀수인 조건, 작은 차원의 최대 개수
        - [두 그래프](two-graphs.md): 네 점마다 짝수 개가 골라지는 세 점의 모임, 그래프의 전환류와의 대응, 정칙 두 그래프와 Seidel 행렬의 두 고윳값, 상대 상한을 달성하는 등각 직선
        - [고정 각의 등각 직선](equiangular-lines-fixed-angle.md): 각을 고정하고 차원을 키울 때의 최대 개수, 내적이 음인 쌍의 그래프와 스펙트럼 반지름 차수, 작은 그래프를 되풀이한 구성, 최대 개수를 정하는 Jiang–Tidor–Yao–Zhang–Zhao 정리, 두 번째 고윳값 중복도의 상한
      - [거리 정칙 그래프](distance-regular-graphs.md)(그래프 개관): 어느 정점에서 보아도 거리별 층 사이의 이웃 수가 같은 그래프, 교차 배열과 고윳값
      - [연관 체계](association-schemes.md): 원소 쌍을 교차수가 일정한 관계로 나눈 구조, Bose–Mesner 대수와 두 고윳값 행렬, 거리 정칙 그래프와 P-다항식 체계, 내부 분포의 Delsarte 부등식
        - [Eberlein 다항식](eberlein-polynomials.md): k 원소 부분집합을 공통 원소의 수로 나눈 관계마다 고윳값을 고유공간의 번호로 적은 다항식, 직교 관계, Kneser 그래프의 고윳값
        - [Leonard 쌍](leonard-pairs.md): 서로의 고유벡터 기저에서 기약 삼중대각으로 적히는 두 선형사상, 표준 순서와 고윳값의 점화식, 삼중대각 관계, Askey–Wilson 쌍대성과 q-Racah 꼴을 정하는 Leonard 정리, Q-다항식 거리 정칙 그래프의 쌍대 인접행렬
          - [Terwilliger 대수](terwilliger-algebra.md): 인접행렬들과 한 원소에서의 관계로 성분을 고르는 대각행렬들이 생성하는 대수, 기약 가군의 직합과 주 가군, 삼중곱 관계, 얇은 가군 위의 Leonard 쌍, 초입방체에서의 차원 C(d+3,3), 부호 상한의 반정부호 계획
  - [차분집합](difference-sets.md): 차가 모든 원소를 고르게 덮는 군의 부분집합, 평행이동이 이루는 대칭 설계, 지표 판정, Paley 와 Singer 차분집합, 승수 정리
    - [Golomb 자](golomb-ruler.md): 두 눈금 쌍의 거리가 모두 다른 자, 길이의 하한 n(n − 1)/2 와 차수 5 이상에서 완전한 자가 없는 것, 최적인 자의 길이 표, λ = 1 차분집합을 정수로 읽은 자, 제곱 나머지로 만드는 Erdős–Turán 구성의 증명
  - [Bruck–Ryser–Chowla 정리](bruck-ryser-chowla.md): 대칭 설계의 존재 조건, v 가 짝수이면 k − λ 가 제곱수, v 가 홀수이면 세 변수 이차방정식의 정수해, 결합행렬의 행렬식과 이차형식의 동치, 차수 6 의 사영평면과 대칭 (29,8,2) 설계의 비존재
- [Latin 방진](latin-squares.md): 행과 열마다 기호가 한 번씩 오는 방진, 직교하는 방진의 최대 개수
- [유한 사영평면](finite-projective-planes.md): 차수 $n$ 평면의 존재 문제와 직교 방진 $n-1$ 개의 동치
- [Zarankiewicz 문제](zarankiewicz-problem.md): $K_{s,t}$ 를 포함하지 않는 이분 그래프의 최대 간선 수
- [Szemerédi–Trotter 정리](szemeredi-trotter.md): 점과 직선의 접촉 횟수 상한, 평면 그래프의 교차 횟수를 세어 얻는 증명
  - [합-곱 문제](sum-product-problem.md): 합집합과 곱집합이 함께 작을 수 없다는 Erdős–Szemerédi 추측, 접촉 수로 얻는 Elekes 의 5/4 와 Solymosi 의 4/3, 유한체의 Bourgain–Katz–Tao 판본
- [Sylvester–Gallai 정리](sylvester-gallai-theorem.md): 한 직선 위에 있지 않은 유한 점 집합에 점 두 개만 지나는 직선이 있다는 정리, 거리가 가장 작은 쌍을 고르는 Kelly 의 증명, 사영평면의 꼭짓점·변·면을 세어 얻는 Melchior 부등식, de Bruijn–Erdős 직선 정리와 Fano 평면, Hesse 배치

## 확률적 방법과 무작위 구조

먼저 읽을 갈래: 극단 조합론, 설계와 접촉 구조. 먼저 읽을 것: [Reed–Muller 부호](reed-muller-codes.md)(정보이론 개관), 직교다항식(해석 개관), [Paley 그래프](paley-graphs.md)(그래프 개관), [분지과정](branching-processes.md)(확률 개관). 시작 문서: [확률적 방법](probabilistic-method.md).

- [확률적 방법](probabilistic-method.md): 무작위로 뽑은 대상이 조건을 만족할 확률이 양수임을 보여 존재를 증명한다
  - [Lovász 국소 보조정리](lovasz-local-lemma.md): 확률이 작고 소수의 사건하고만 얽힌 나쁜 사건들을 모두 피할 확률이 양수라는 정리, 의존성 그래프, 대칭형과 비대칭형, Shearer 의 상수, 충족 가능성과 초그래프 2-색칠
    - [Moser–Tardos 알고리즘](moser-tardos-algorithm.md): 일어난 나쁜 사건의 변수만 다시 뽑아 국소 보조정리가 존재를 보인 값을 찾는 알고리즘, 증거 나무와 기대 반복 횟수 상한
    - [국소 보조정리의 Shearer 경계](lll-shearer-bound.md): 모든 유도 부분그래프에서 독립집합 다항식을 확률의 음수에서 계산한 값이 양수인 범위가 결론이 성립하는 정확한 범위라는 정리, 이웃한 사건을 겹치지 않게 놓는 가장 나쁜 배치, 최대 차수 d 의 경계 (d−1)^(d−1)/d^d, 경로의 1/4, Scott–Sokal 의 영점 없는 다원판. 확률 개관의 단단한 알갱이 모형을 먼저 읽는다
  - [Erdős–Selfridge 정리](erdos-selfridge-theorem.md): 승리 집합의 크기로 정한 합이 1/2 보다 작으면 나중에 두는 사람이 모든 승리 집합을 막는다는 정리, 조건부 기댓값으로 만든 위험 함수 전략
- [Harris 부등식](harris-inequality.md): 독립 동전으로 정해지는 증가 사건 둘이 양의 상관을 갖는다는 부등식, 증가·감소 사건의 음의 상관, Kleitman 보조정리, 침투의 임계확률
  - [FKG 부등식](fkg-inequality.md): 자리별 최댓값과 최솟값에 대한 격자 조건을 만족하는 의존 측도에서 증가 함수 둘의 양의 상관, Holley 부등식, Ahlswede–Daykin 네 함수 정리, Ising 측도와 무작위 클러스터 측도
    - [XYZ 부등식](xyz-inequality.md): 무작위 선형 확장에서 x 가 y 보다 앞인 사건과 x 가 z 보다 앞인 사건의 양의 상관, 함수 공간의 분배격자로 FKG 정리에 옮기는 증명, 방향이 다른 비교 사건
- [Shearer 보조정리](shearer-lemma.md): 좌표를 k 번 덮는 부분 묶음들의 엔트로피 합이 전체 엔트로피의 k 배 이상이라는 부등식, Loomis–Whitney 부등식, 집합족 판본, 그래프의 삼각형 수 상한
  - [Han 부등식](han-inequality.md): 좌표를 하나씩 뺀 묶음들의 엔트로피 합이 전체의 n−1 배 이상이라는 부등식, 평균 엔트로피의 감소와 독립일 때의 등호, 초입방체 부분집합의 모서리 수 상한, 상대 엔트로피판과 엔트로피의 텐서화
  - [Kahn–Zhao 정리](kahn-zhao-theorem.md): d 정칙 그래프의 독립집합 수가 (2^(d+1)−1)^(n/2d) 이하이고 완전 이분 그래프의 서로소 합에서 등호라는 정리, 순환과 정사각형의 비교, Shearer 보조정리로 하는 이분 그래프의 증명과 Zhao 의 이중 덮개, 단단한 알갱이 모형의 분배함수. 독립집합 문제(계산 개관)를 먼저 읽는다
    - [Galvin–Tetali 정리](galvin-tetali-theorem.md): d 정칙 이분그래프에서 모든 목표 그래프로 가는 준동형 수가 정점 하나당 K(d,d) 에서 가장 크다는 정리, Shearer 보조정리와 [Jensen 부등식](jensen-inequality.md)의 엔트로피 증명, 이분이 아닐 때의 반례. 그래프 개관의 그래프 준동형을 먼저 읽는다
- [Erdős–Rényi 랜덤 그래프](erdos-renyi-graphs.md): 간선을 독립으로 넣은 그래프의 문턱 현상, 연결성과 거대 성분
  - [Janson 부등식](janson-inequality.md): 겹치는 드문 사건이 하나도 일어나지 않을 확률의 상한 exp(−μ+Δ/2), Harris 하한, 겹침이 큰 경우와 무작위 그래프의 삼각형
  - [구성 모형](configuration-model.md): 차수열을 정해 반쪽 간선을 무작위로 짝짓는 그래프, 단순할 확률과 고른 분포, Molloy–Reed 거대 성분 판정과 두꺼운 꼬리 차수
    - [Barabási–Albert 모형](barabasi-albert-model.md): 새 정점이 차수에 비례해 이웃을 고르며 자라는 그래프, 차수의 제곱근 성장과 정확한 차수 분포 2m(m+1)/k(k+1)(k+2), 성장과 선호 연결이 함께 있어야 나오는 거듭제곱 꼬리. 확률 개관의 Pólya 항아리를 먼저 읽는다
  - [편향 Maker–Breaker 게임](biased-maker-breaker-games.md): Breaker 가 한 번에 b 개를 차지하는 게임의 문턱 편향, Beck 판정과 연결성·Hamilton 게임의 n/ln n, 랜덤 그래프 직관과 삼각형 게임의 √n
  - [준무작위 그래프](quasirandom-graphs.md): 간선 밀도와 네 칸 순환의 수가 무작위 그래프와 같은 그래프 열, 고윳값·불일치·부분 그래프 수와의 동치인 Chung–Graham–Wilson 정리
    - [준무작위 토너먼트](quasirandom-tournaments.md): 어느 두 무리 사이의 승패도 거의 반반인 토너먼트 열, 일치 수의 합과 승패 행렬의 고윳값으로 하는 Chung–Graham 동치, [Paley 토너먼트](paley-tournaments.md), 순위의 역전 수 하한
  - [Potts 모형](potts-model.md): 그래프의 정점에 색을 배정하는 분포, 무작위 클러스터 표현과 분배함수의 전개
  - [부울 함수의 Fourier 해석](boolean-fourier.md): 초입방체 위 함수의 Fourier 전개, 영향력과 잡음 민감도
    - [굽은 함수](bent-functions.md): Walsh 계수의 절댓값이 모두 2^(m/2) 인 함수, 비선형성의 상한, 미분의 균형과 Hadamard 차분집합, Maiorana–McFarland 구성
      - [APN 함수](apn-functions.md): 입력 차마다 출력 차가 두 번 이하로 나오는 n 비트 함수, 차분 균일성, Gold 함수와 역함수, 완전 비선형 함수와 거의 굽은 함수, 짝수 차원의 APN 치환, 차분 공격과 블록 암호의 S-상자
    - [Krawtchouk 다항식](krawtchouk-polynomials.md): 무게가 k 인 문자열에 대한 부호 합을 상대의 무게의 다항식으로 쓴 것, 생성함수 (1 − z)ⁱ(1 + z)ⁿ⁻ⁱ, 이항 가중치에 대한 직교 관계와 삼항 점화식, 초입방체의 고윳값
  - [초축약성](hypercontractivity.md): 잡음 연산자가 낮은 지수 노름으로 높은 지수 노름을 누른다는 성질, Bonami 보조정리와 저차 다항식의 꼬리, 작은 집합 확장 정리, 로그 Sobolev 부등식과의 동치
  - [Kahn–Kalai–Linial 정리](kkl-theorem.md): 균형 잡힌 부울 함수에는 영향력이 log n/n 이상인 좌표가 있다. 초축약성을 쓴 증명, Tribes 함수, Friedgut 정리
    - [Friedgut junta 정리](friedgut-junta-theorem.md): 총 영향력이 K 이하인 부울 함수는 좌표 2^O(K/ε) 개짜리 함수와 ε-가깝다. 초축약성으로 낮은 준위를 누르는 증명, 지수의 필요성, Bourgain 의 일반화
  - [다항식의 불변 원리](invariance-principle-polynomials.md): 영향력이 작은 저차 다항식의 값 분포가 ±1 입력과 Gauss 입력에서 가깝다는 정리, Lindeberg 치환과 Borell 의 등주정리로 얻는 Majority is Stablest
- [고차원 Expander](high-dimensional-expanders.md): 꼭짓점 주변의 연결 고리가 모두 잘 연결된 단체 복합체, 사면체 겉면의 고윳값 −1/2 과 −1/3, 내림 정리 λ/(1−λ), 내림-올림 걷기의 곱 공식 하한, 스핀계의 복합체와 [Glauber 동역학](glauber-dynamics.md)

## 위상적 조합론

먼저 읽을 갈래: 세기의 기초, 극단 조합론. 먼저 읽을 것: [Brouwer 고정점 정리](brouwer-fixed-point.md), [Borsuk–Ulam 정리](borsuk-ulam.md)(위상 개관), [Delaunay 삼각분할](delaunay-triangulation.md)(계산 개관). 시작 문서: [Sperner 보조정리](sperner-lemma.md).

- [Sperner 보조정리](sperner-lemma.md): 단체분할의 이름표가 강제하는 완전 이름표 단체, Brouwer 고정점 정리의 조합적 증명
  - [Hex 게임](hex-game.md): 가득 찬 판에서 정확히 한 사람이 이겨 있다는 Hex 정리와 Brouwer 고정점 정리의 동치, 전략 훔치기로 얻는 먼저 두는 사람의 승리, 판정의 PSPACE-완전성
  - [KKM 정리](kkm-theorem.md)(Knaster–Kuratowski–Mazurkiewicz): 면 구조를 따르는 닫힌 덮개의 공통점, Brouwer 고정점 정리와의 동치
- [Tucker 보조정리](tucker-lemma.md): 반대칭 이름표가 강제하는 보완 간선, Borsuk–Ulam 정리의 조합적 판본
- [Kneser 그래프](kneser-graphs.md): 서로 만나지 않는 $k$ 집합을 잇는 그래프, 독립수와 Lovász 의 채색수 $n-2k+2$
  - [목걸이 분할 정리](necklace-splitting.md): $t$ 종류의 구슬을 $q$ 명에게 공평히 나누는 절단 $t(q-1)$ 개
- [2차 다면체](secondary-polytopes.md): 점 배치의 정칙 삼각분할을 꼭짓점으로 하는 다면체, 단체 부피 합의 GKZ 벡터, 높이의 일차식 최소화로 정해지는 삼각분할, 변과 뒤집기, 볼록 다각형의 결합다면체, 정칙이 아닌 여섯 점 삼각분할, 판별식의 Newton 다면체
  - [섬유 다면체](fiber-polytopes.md): 사영의 단면을 평균한 다면체, 차원이 dim P − dim Q 인 것, 일차함수로 고른 정합 단면과 꼭짓점, 정육면체를 좌표합으로 내린 순열 다면체, 단체를 내린 2차 다면체

## 대수적 조합론

먼저 읽을 갈래: 분할과 조합적 종. 먼저 읽을 것: [Lie 대수](lie-algebras.md), [근계](root-systems.md), [Coxeter 군](coxeter-groups.md)(추상대수 개관). 시작 문서: [대칭함수](symmetric-functions.md).

- [대칭함수](symmetric-functions.md): 변수 치환으로 변하지 않는 다항식, 네 기저와 Newton 항등식
- [Weyl 지표 공식](weyl-character-formula.md): 반단순 Lie 대수의 기약표현의 지표를 근계의 자료로 주는 식
  - [MV 순환](mv-cycles.md)(Mirkovic–Vilonen): 아핀 Grassmann 다양체의 순환이 쌍대군 표현의 무게 기저가 된다
- [Schur 다항식](schur-polynomials.md): 두 행렬식의 비로 쓰이는 대칭다항식, 분할과 Young 표의 대응
  - [Pieri 규칙](pieri-rule.md): Schur 다항식에 h_k 와 e_k 를 곱하면 가로 띠와 세로 띠를 붙인 도형의 합이 된다는 규칙, 행 삽입을 쓰는 증명, Kostka 수와 분기 규칙, 대칭 거듭제곱과의 텐서곱
  - [Littlewood–Richardson 규칙](littlewood-richardson.md): Schur 다항식의 곱을 전개한 계수를 기울어진 표의 개수로 세는 규칙
  - [Schubert 계산](schubert-calculus.md): 선형 부분공간의 교차 조건을 만족하는 부분공간의 개수를 세는 방법
  - [Casselman–Shalika 공식](casselman-shalika.md): 비분기 자리의 구면 Whittaker 함수 값을 쌍대군의 기약지표로 주는 공식
  - [Hall–Littlewood 다항식](hall-littlewood-polynomials.md): t=0 에서 Schur 다항식, t=1 에서 단항 대칭다항식이 되는 대칭다항식, Kostka–Foulkes 다항식과 charge, 유한 아벨 p 군의 Hall 대수
- [Lindström–Gessel–Viennot 보조정리](lindstrom-gessel-viennot-lemma.md): 서로 만나지 않는 경로 체계의 가중치 합을 경로 수 행렬의 행렬식으로 주는 정리, 첫 교점에서 꼬리를 맞바꾸는 부호 반전 짝짓기, 평면 그래프에서의 개수 공식과 [완전 음 아닌 행렬](totally-nonnegative-matrices.md), Catalan 수의 Hankel 행렬식과 Jacobi–Trudi 항등식. 선형대수 개관의 행렬식을 먼저 읽는다
  - [평면 분할](plane-partitions.md): 구석에 쌓은 정육면체 더미를 적은 수의 표, MacMahon 생성함수와 상자 공식, 육각형의 마름모 쪽매와의 대응, 겹치지 않는 경로의 이항계수 행렬식
  - [Pólya 빈도 수열](polya-frequency-sequences.md): [Toeplitz 행렬](toeplitz-matrices.md)이 완전 음 아닌 행렬인 수열, 로그 오목성과 합성곱에 대한 닫힘, 생성함수의 곱 꼴을 주는 Aissen–Schoenberg–Whitney–Edrei 정리, 실근 다항식의 계수. 선형대수 개관의 완전 음 아닌 행렬을 먼저 읽는다
  - [완전 음 아닌 Grassmann 다양체](totally-nonnegative-grassmannian.md): 최대 소행렬식을 모두 0 이상으로 맞출 수 있는 부분공간, 반 바퀴 안에서 반시계로 도는 평면 벡터, 양의 세포와 장식된 순열, Gr(2,4) 의 세포 33 개, k(n−k)+1 개 좌표의 양성 판정, plabic 그래프와 닫힌 공. 선형대수 개관의 완전 음 아닌 행렬과 Grassmann 다양체를 먼저 읽는다
    - [Heilmann–Lieb 정리](heilmann-lieb-theorem.md): 매칭 다항식의 근이 모두 실수이고 절댓값이 2√(Δ−1) 미만이라는 정리, 꼭짓점 하나를 지우는 점화식과 끼움, Godsil 의 경로 나무, 매칭 수열의 로그 오목성. 그래프 이론 개관의 매칭을 먼저 읽는다
- [교대 부호 행렬](alternating-sign-matrices.md): 행과 열마다 1 과 −1 이 번갈아 나오는 행렬, Dodgson 응축의 λ 행렬식을 전개한 Robbins–Rumsey 공식, 개수의 곱 공식과 단조 삼각형, 정사각 얼음 모형, 2 가중 셈. 선형대수 개관의 행렬식을 먼저 읽는다
  - [Aztec 다이아몬드](aztec-diamond.md): 계단 모양 영역의 도미노 덮기, 그 수 2^(n(n+1)/2) 와 응축 점화식, 교대 부호 행렬의 2 가중 셈, 내접원 밖이 굳는 북극권 정리
- [갈고리 길이 공식](hook-length-formula.md): 표준 Young 대각표의 개수를 칸마다 센 갈고리 길이의 곱으로 주는 공식, 모서리 점화식과 갈고리 걷기 증명
- [Young 격자](youngs-lattice.md): 도형의 포함으로 순서를 준 분할 전체, 올림·내림 연산자의 관계 DU−UD=I 와 대각표 수의 제곱합
  - [미분 순서집합](differential-posets.md): 위로 덮는 원소가 아래로 덮이는 원소보다 r 개 많은 층진 순서집합, DU−UD=rI 와 Fibonacci 격자
- [Robinson–Schensted–Knuth 대응](robinson-schensted-knuth.md): 순열을 행 삽입으로 같은 모양의 표준 Young 대각표 쌍으로 보내는 전단사, 역순열의 대칭성과 Cauchy 항등식
  - [최장 증가 부분수열](longest-increasing-subsequence.md): 꼬리 배열로 길이를 구하는 알고리즘, RSK 모양의 첫 행이 그 길이라는 Schensted 정리, 무작위 순열에서의 Tracy–Widom 요동
  - [Gessel 항등식](gessel-identity.md): 가장 긴 증가 부분수열이 k 이하인 순열의 수를 [Bessel 함수](bessel-functions.md)의 Toeplitz 행렬식으로 적는 공식, Cauchy–Binet 공식을 쓰는 증명
- [Jeu de taquin](jeu-de-taquin.md): 기울어진 대각표의 수를 빈칸으로 밀어 보통의 대각표로 정렬하는 규칙, 결과가 미는 순서와 무관하고 RSK 삽입과 같다
- [Knuth 동치](knuth-equivalence.md): 세 글자 바꾸기로 이어지는 낱말을 모으는 동치관계, 같은 삽입 대각표와 동치이고 몫이 plactic 모노이드다
  - [결정 기저](crystal-bases.md): 낱말 위의 괄호 맞추기 규칙으로 긋는 결정 그래프, 연결 성분이 반표준 대각표의 결정과 동형이고 Knuth 동치가 같은 자리와 동치라는 정리
- [Littelmann 경로 모형](littelmann-path-model.md): 무게 공간의 꺾은선 경로를 접고 옮기는 근 연산자로 기약표현의 지표와 텐서곱 분해를 세는 모형
- [Schur–Weyl 쌍대성](schur-weyl-duality.md): 텐서곱에 작용하는 대칭군과 일반선형군이 서로의 중심화대수가 된다
  - [Brauer 대수](brauer-algebras.md): 완전 짝짓기 도형이 기저인 대수, 직교군과 심플렉틱군 쪽의 중심화대수
- [클러스터 대수](cluster-algebras.md): 변이라는 교환 규칙으로 생성한 가환환, 모든 변수가 Laurent 다항식이고 유한형이 Dynkin 도형으로 분류된다
- [Kazhdan–Lusztig 다항식](kazhdan-lusztig.md): Coxeter 군의 Hecke 대수에 정의되는 다항식, 기약표현의 지표 중복도를 준다
  - [범주 O](category-o.md): 무게 분해가 되는 Lie 대수 가군의 범주, Verma 가군의 합성열이 조합 자료가 된다

## 격자와 부호

먼저 읽을 갈래: 세기의 기초. 먼저 읽을 것: [격자](lattices.md), [모듈러 형식](modular-forms.md)(정수론 개관), [Golay 부호](golay-codes.md), [자기쌍대 부호](self-dual-codes.md)(정보이론 개관). 시작 문서: [구 채우기](sphere-packing.md).

- [구 채우기](sphere-packing.md): 같은 크기의 공을 겹치지 않게 쌓아 얻는 밀도의 최댓값
  - [Penrose 쪽매](penrose-tiling.md): 연과 화살촉 두 종으로 평면을 비주기적으로 덮는 쪽매, 합성의 유일성과 결정학적 제한
- [theta 급수](theta-series.md): 격자 벡터를 길이별로 세어 만든 생성함수, 짝수 유니모듈러 격자에서 모듈러 형식이 된다
  - [Siegel–Weil 공식](siegel-weil.md): 같은 류의 정부호 이차형식의 표현 개수를 가중 평균한 값에 닫힌 식을 준다
- [Niemeier 격자](niemeier-lattices.md): 24 차원 짝수 유니모듈러 격자 24 개의 분류, 근계로 구분된다
  - [Leech 격자](leech-lattice.md): 근 벡터가 없는 24 차원 격자, 접촉수 196560 과 Conway 군
  - [Schellekens 목록](schellekens-list.md): 중심 전하 24 의 꼴지점 작용소 대수 71 개의 분류
  - [Mathieu 군](mathieu-groups.md): Golay 부호의 자기동형으로 얻는 다섯 개의 산재 단순군
- [Assmus–Mattson 정리](assmus-mattson-theorem.md): 쌍대 부호의 무게 종류가 적으면 한 무게의 부호어 지지집합이 t-설계를 이룬다는 정리, [확장 Hamming 부호](hamming-codes.md)의 S(3,4,8)과 확장 Golay 부호의 S(5,8,24)
- [Mock 모듈러 형식](mock-modular-forms.md): 비정칙 보정항을 더하면 모듈러 형식이 되는 정칙 $q$ 급수
  - [Dyson 의 rank 와 crank](dyson-rank-crank.md): 분할수의 합동식을 설명하는 두 통계량
- [구면 설계](spherical-designs.md): 차수 t 이하 다항식의 구면 평균을 유한 점의 평균으로 맞추는 점 모임, 정팔면체와 정이십면체, Delsarte–Goethals–Seidel 하한과 단단한 설계, E₈ 와 Leech 격자의 최소 벡터. 구면조화함수(대수 개관)를 먼저 읽는다
  - [접촉수 문제](kissing-number.md): 한 공에 닿는 공의 최대 개수, Gegenbauer 다항식의 Schoenberg 양성과 선형계획 상한, 8 차원 240 과 24 차원 196560, 3 차원 12 와 4 차원 24
- [Ehrhart 다항식](ehrhart-polynomial.md): 격자 다면체를 정수배로 팽창했을 때의 격자점 개수. 최적화 개관의 볼록 다면체를 먼저 읽는다

# 연관 문서

## 선수지식

- [집합](sets.md)

## 더 알아보기

- [셈의 기본 원리](counting-principles.md)
- [Matroid](matroids.md)

#combinatorics #overview
