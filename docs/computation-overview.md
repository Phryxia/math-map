# 계산 개관

# 개요

계산 이론(theory of computation)은 기계가 어떤 문제를 풀 수 있는지, 풀 수 있다면 얼마나 빨리 푸는지를 묻는 분야다. 주어진 프로그램이 언젠가 멈추는지 판정하는 프로그램은 만들 수 없고, 도시 $30$ 개를 한 번씩 도는 가장 짧은 경로는 가능한 순서를 다 따지면 $29!/2$ 가지라 현실적인 시간에 끝나지 않는다. 한 문제를 다른 문제로 바꾸는 변환을 만들어 두 문제의 어려움을 비교하고, 그 비교로 풀 수 없음을 증명하거나 문제들을 어려운 순서로 나눈다.

처음 읽는 사람은 [계산 가능성](computability.md)에서 시작한다.

# 지도

```mermaid
graph TD
  CA["기수"] --> CB["계산 가능성"]
  CB --> KC["Kolmogorov 복잡도"]
  EN["Shannon 엔트로피"] --> KC
  KC --> MLR["Martin-Löf 무작위성"]
  CB --> FA["유한 오토마타"]
  FA --> TA["나무 오토마타"]
  TA --> CT["Courcelle 정리"]
  CB --> RT["Rice 정리"]
  CB --> LC["Lambda calculus"]
  CB --> DT["영역 이론"]
  LC --> CH["Curry–Howard 대응"]
  CB --> PN["P 대 NP 문제"]
  PN --> NPC["NP-완전성과 Cook–Levin 정리"]
  NPC --> AA["근사 알고리즘"]
  AA --> LPR["LP 반올림"]
  AA --> PCP["PCP 정리"]
  PCP --> UG["유일게임 추측과 2-to-2 정리"]
  LP["선형계획법"] --> LPR
  LPR --> SDP["반정부호 계획법"]
  SDP --> UG
  TS["위상정렬"] --> DP["동적 계획법"]
  DP --> SP["최단경로"]
  DT --> SP
  UF["서로소 집합 자료구조"] --> DC["동적 연결성"]
  DC --> LCT["Link-cut tree"]
  DL["이산로그"] --> PQ["격자 기반 후양자 암호"]
  LA["격자"] --> SVP["최단벡터 문제"]
  SVP --> PQ
  PQ --> HE["완전동형암호"]
  DL --> EC["타원곡선"]
  EC --> PBC["쌍선형 암호"]
  ECC["오류정정부호"] --> CC["채널 부호화 정리"]
  EN --> SC["무손실 부호화 정리"]
  SC --> CC
```

# 갈래

처음 읽는 사람은 계산 가능성과 계층, 계산 모형과 의미론, 복잡도와 근사 한계의 순서로 읽는다. 그 뒤는 설계와 응용으로 갈린다.

- 알고리즘 설계와 자료구조는 다항시간 안에서 비용을 줄이는 방법을 다룬다.
- 암호는 복잡도의 난해성을 안전성의 가정으로 쓴다.
- 대수와 수론의 계산은 유한체와 격자 위에서 수를 세는 알고리즘을 다룬다.
- 양자 계산은 진폭의 상쇄로 답을 고르는 회로, 얽힌 상태로 정보를 옮기고 재는 방법, 그 오류의 정정을 다룬다.
- 정보이론과 무작위성은 부호화 길이로 불확실성과 무작위성을 잰다.
- 생성모형은 분포를 학습해 표본을 만든다.

최적화 쪽의 완화와 쌍대성은 [최적화 개관](optimization-overview.md)에, 논리 쪽의 대응은 [수학기초론 개관](foundations-overview.md)에 있다.

## 계산 가능성과 계층

먼저 읽을 것: [기수](cardinality.md)(기초 개관). 시작 문서: [계산 가능성](computability.md).

- [계산 가능성](computability.md): Turing 기계, 대각선 논법, 결정 불가능성
- [재귀함수](recursive-functions.md): 합성, 원시 재귀, 최소화로 정의한 함수족, Ackermann 함수와 Kleene 정규형
- [정지 문제](halting-problem.md): 프로그램이 멈추는지 판정하는 알고리즘이 없다는 Turing 의 정리, 정지 집합이 계산 가능하게 열거 가능한 집합 가운데 가장 어렵다는 완전성, 바쁜 비버 함수
  - [Myhill 동형 정리](myhill-isomorphism-theorem.md): 서로에게 일대일 환원되는 두 집합 사이에, 한쪽 집합의 원소를 다른 쪽 집합의 원소로 보내는 계산 가능한 전단사가 있다는 정리. Cantor–Schröder–Bernstein 정리를 계산 가능한 함수로 옮긴 것
  - [Post 대응 문제](post-correspondence-problem.md): 도미노를 늘어놓아 위아래 문자열을 같게 만드는 문제의 결정 불가능성, 문맥 자유 문법과 행렬 곱으로의 환원
  - [Hilbert 의 10번 문제](hilberts-tenth-problem.md): 계산 가능하게 열거 가능한 집합이 다항방정식의 해 존재로 정의된다는 MRDP 정리, 정수해가 있는지 판정하는 알고리즘이 없다는 것
  - [Wang 타일](wang-tiles.md): 색칠한 정사각형으로 평면을 덮는 도미노 문제의 결정 불가능성(Berger 정리)과 비주기 타일 집합
- [레지스터 기계](register-machines.md): 칸에 1 을 더하는 명령과 0 이 아니면 1 을 빼는 명령만 쓰는 계산 모형, 부분 재귀 함수와의 동치, 두 칸으로 Turing 기계를 흉내 내는 Minsky 정리, 한 칸 기계와 영 검사 없는 기계의 판정 가능성
  - [FRACTRAN](fractran.md): 분수 목록을 프로그램으로 삼아 정수에 차례로 곱하는 Conway 의 계산 모형, 레지스터 기계의 모사와 보편성, 소수를 나열하는 PRIMEGAME
  - [벡터 덧셈 계](vector-addition-systems.md): 성분이 음수가 되지 않게 정수 벡터를 더하는 계산 모형과 Petri 그물, 단조성과 Dickson 보조정리, Karp–Miller 나무로 하는 덮개 가능성 판정, 도달 가능성의 판정 가능성과 Ackermann 완전성
- [세포 자동자](cellular-automata.md): 모든 칸이 이웃만 보고 같은 규칙으로 동시에 바뀌는 계산 모형, 기본 세포 자동자의 규칙 번호와 생명 게임, Curtis–Hedlund–Lyndon 정리, 에덴 동산 정리, 규칙 110 의 계산 보편성
  - [Langton 개미](langtons-ant.md): 칸의 색을 보고 돌고 그 색을 뒤집는 개미 한 마리, 9977 걸음 뒤 104 걸음 주기의 고속도로, 경로가 유계가 아니라는 정리와 그 홀짝 증명, 상태를 되돌릴 수 있음, 여러 색 개미
- [Kleene 재귀 정리](kleene-recursion-theorem.md): 계산 가능한 전함수마다 같은 부분함수를 계산하는 고정점 번호가 있다는 정리, 자기 번호를 쓰는 프로그램
- [Rice 정리](rice-theorem.md): 자명하지 않은 의미론적 성질은 모두 결정 불가능
  - [Rice–Shapiro 정리](rice-shapiro-theorem.md): 인식 가능한 의미론적 성질은 유한 조각으로 확인되는 것뿐
- [Turing 차수](turing-degrees.md): 결정 불가능성의 정도를 재는 순서, 도약과 Post 문제
  - [Arslanov 완비성 판정법](arslanov-completeness-criterion.md): 계산 가능하게 열거 가능한 집합이 정지 집합을 계산하는 것과 고정점 없는 함수를 계산하는 것의 동치
  - [1-일반 수열](one-generic-sequences.md): 계산 가능하게 열거되는 문자열 집합마다 그 안에 들거나 들 수 없게 되는 수열, 정지 문제로 하는 구성과 도약, 범주로 큰 집합
- [산술적 계층](arithmetical-hierarchy.md): 한정기호 교대 횟수로 매긴 층, Post 정리와 각 층의 완전 집합
- [해석적 계층](analytical-hierarchy.md): 함수 한정기호로 올린 층, Kleene 정리와 사영 계층
- [초산술적 계층](hyperarithmetical-hierarchy.md): 계산가능한 서수까지 밀어 올린 도약, Kleene 의 $\mathcal O$ 와 $\Delta^1_1$
  - [Σ¹₁ 경계 정리](sigma11-boundedness.md): 정렬근거 나무의 $\Sigma^1_1$ 집합에서 순위의 상한이 $\omega_1^{\mathrm{CK}}$ 미만
- [Π⁰₁ 부류](pi01-classes.md): 계산가능한 나무의 가지 집합, 기저 정리와 PA(Peano arithmetic) 차수
  - [PA 차수](pa-degrees.md): Peano 산술의 완전한 확장을 계산하는 차수, 최소 원소의 부재와 Scott 집합

## 계산 모형과 의미론

먼저 읽을 갈래: 계산 가능성과 계층. 먼저 읽을 것: [Galois 연결](galois-connections.md)(순서론 개관), [결정성](determinacy.md)(기초론 개관). 시작 문서: [유한 오토마타](finite-automata.md).

- [유한 오토마타](finite-automata.md): 유한 상태 모형, Myhill–Nerode 정리, 펌핑 보조정리
  - [문맥 자유 문법](context-free-grammars.md): 변수 하나를 바꾸는 규칙으로 생성하는 언어, 푸시다운 오토마타와의 동치, CYK(Cocke–Younger–Kasami) 판정과 결정 불가능한 문제
- [Knuth–Morris–Pratt 알고리즘](knuth-morris-pratt.md): 패턴의 가장 긴 경계를 적은 실패 함수로 본문을 되읽지 않고 $O(n+m)$ 시간에 검색한다. 문자열 검색 오토마타와 주기
  - [Boyer–Moore 알고리즘](boyer-moore.md): 패턴의 오른쪽 끝부터 비교하고 나쁜 글자 규칙과 좋은 접미사 규칙으로 패턴을 여러 칸씩 옮긴다. 최선 n/m 번의 비교, Cole 의 3n 상한, Horspool 판
  - [Z 알고리즘](z-algorithm.md): 각 자리에서 시작하는 부분이 맨 앞과 몇 글자 같은지를 Z 상자의 정보를 다시 써서 2n 번 이하의 비교로 구한다. 문자열 검색, 실패 함수와 가장 짧은 주기
    - [Manacher 알고리즘](manacher-algorithm.md): 가장 오른쪽까지 닿은 회문 안에서 거울 자리의 반지름을 다시 써서 모든 자리의 회문 반지름을 선형 시간에 구한다. 서로 다른 회문이 n 개 이하라는 정리
- [나무 오토마타](tree-automata.md): 순위 나무를 받는 유한 상태 기계, 닫힘 연산 네 가지와 단항 2차 논리와의 대응
- [Büchi–Elgot–Trakhtenbrot 정리](buchi-elgot-trakhtenbrot-theorem.md): 정규언어가 위치의 집합을 고르는 단항 2차 논리로 정의되는 언어와 같다는 정리, 상태를 집합 변수로, 한정사를 추측하는 글자로 바꾸는 번역
  - [스타 없는 언어](star-free-languages.md): 스타 없이 합집합, 이어 붙이기, 여집합으로 만든 언어, 문법 모노이드의 비주기성으로 판정하는 Schützenberger 정리
  - [Büchi 오토마타](buchi-automata.md): 수용 상태를 무한히 자주 지나면 받아들이는 무한 문자열의 오토마타, 결정적 판본의 약함, 여집합과 S1S 의 결정 가능성, LTL(linear temporal logic) 모델 검사
    - [McNaughton 정리](mcnaughton-theorem.md): 무한히 나오는 상태들의 집합으로 판정하는 결정적 오토마타가 Büchi 오토마타와 같은 언어를 인식한다는 정리, Muller·Rabin·패리티 조건과 Safra 구성
    - [선형 시제 논리](linear-temporal-logic.md): 다음, 언젠가, 항상, ~할 때까지로 실행을 적는 논리, 1차 논리와 같다는 Kamp 정리, Büchi 오토마타로의 번역과 PSPACE-완전한 모델 검사
      - [계산 나무 논리](computation-tree-logic.md): 어떤 경로와 모든 경로를 시제 연산자 앞에 붙이는 논리, 상태를 표시해 가는 선형 시간 모델 검사와 고정점 표현, LTL 과의 표현력 비교
        - [양상 μ 계산](modal-mu-calculus.md): 다음 상태 연산과 최소·최대 고정점으로 성질을 적는 논리, 교대 깊이, 시제 논리의 번역과 두 사람 게임으로의 모델 검사
          - [패리티 게임](parity-games.md): 가장 큰 우선순위의 홀짝으로 승자를 정하는 그래프 위의 무한 게임, 위치 결정성, 끌개를 떼어 내는 Zielonka 알고리즘과 준다항 시간 판정
            - [Büchi–Landweber 정리](buchi-landweber-theorem.md): 입력마다 출력을 내는 무한 게임에서 Büchi 오토마타로 적은 요구를 지키는 프로그램의 존재 판정과 유한 상태 필승 전략, 결정적 오토마타와 패리티 게임을 거치는 합성
          - [Bisimulation](bisimulation.md): 같은 명제를 가지고 한 걸음씩 서로 따라가는 상태 짝짓기, 양상 μ 계산 식의 불변성, Hennessy–Milner 정리와 분할 세분 계산
    - [Rabin 나무 정리](rabin-tree-theorem.md): 무한 이진 나무를 읽는 Rabin 조건의 오토마타, 여집합 닫힘과 두 후속자 단항 2차 이론의 결정 가능성
- [Lambda calculus](lambda-calculus.md): 함수 적용만으로 세운 계산 모형, $\beta$ 축약과 Church–Rosser 정리
  - [Curry–Howard 대응](curry-howard.md): 증명과 프로그램, 명제와 타입의 대응
- [Church–Turing 논제](church-turing-thesis.md): 효과적 계산 가능성을 Turing 기계로 정의하는 주장, 세 정의의 동치와 Turing 의 분석
- [영역 이론](domain-theory.md): 재귀 정의의 의미를 최소 고정점으로
  - [추상해석](abstract-interpretation.md): Galois 연결로 맺은 구체와 추상 의미, 고정점 근사
  - [애니온](anyons.md): 꼬임군의 표현으로 만드는 결맞음 오류에 강한 계산 모형

## 복잡도와 근사 한계

먼저 읽을 갈래: 계산 가능성과 계층. 시작 문서: [P 대 NP 문제](p-np.md).

- [P 대 NP 문제](p-np.md): 다항시간 판정과 다항시간 검증의 분리 문제
  - [무작위 복잡도 부류](randomized-complexity-classes.md): 한쪽 오류의 RP 와 coRP, 오류 없는 ZPP, 양쪽 유계 오류의 BPP, 반복으로 오류 줄이기와 Adleman 정리
  - [불 회로](boolean-circuits.md): 게이트의 방향 비순환 그래프로 계산하는 모형, 크기와 깊이, P/poly 와 Shannon 의 세기 하한, 상수 깊이 회로의 홀짝 하한
  - [Håstad 스위칭 보조정리](switching-lemma.md): 무작위 제한 뒤 폭이 작은 DNF 가 얕은 결정 나무가 될 확률의 상한, 층 바꾸기로 증명하는 홀짝 함수의 상수 깊이 지수 하한과 Linial–Mansour–Nisan 의 Fourier 집중
  - [Razborov–Smolensky 정리](razborov-smolensky.md): 법 p 게이트를 더한 상수 깊이 회로가 법 q 함수를 계산하지 못한다는 하한, 회로의 낮은 차수 다항식 근사와 홀짝 함수의 근사 불가능
  - [단조 회로](monotone-circuits.md): AND 와 OR 만으로 된 회로, 해바라기로 근사자를 줄이는 Razborov 의 클리크 하한, 완전 매칭으로 본 단조 크기와 일반 크기의 간격, Karchmer–Wigderson 정리
  - [시간 계층 정리](time-hierarchy-theorem.md): 시간을 더 주면 판정되는 언어가 늘어난다는 대각선 논법, P ≠ EXPTIME, 게으른 대각선 논법과 간격 정리, 상대화와 Baker–Gill–Solovay 정리
- [NP-완전성과 Cook–Levin 정리](np-completeness.md): 환원과 완전성, SAT(satisfiability) 의 보편성
  - [제약 만족 문제](constraint-satisfaction-problems.md): 변수마다 허용된 값의 조합만 쓰는 판정 문제, 해를 자리마다 섞는 다형사상, Schaefer 의 불 이분법과 Hell–Nešetřil 정리, WNU 다형사상으로 가르는 Bulatov–Zhuk 이분법. 그래프 개관의 그래프 준동형을 먼저 읽는다
    - [국소 일관성](local-consistency.md): 변수 두세 개씩 보며 함께 쓸 수 없는 값의 조합을 지우는 검사, 경로 일관성과 (k, l)-일관성, 다수 연산과 폭 (2, 3), WNU 로 하는 Barto–Kozik 정리, 법 2 일차방정식이 유계 폭이 아닌 것
    - [N 퀸 문제](n-queens-problem.md): 서로 공격하지 않는 퀸 n 개의 배치, 열부터 놓는 되추적, n 을 6 으로 나눈 나머지로 적는 해와 그 증명, (0.143n)ⁿ 꼴의 개수, NP-완전인 완성 문제
  - [Fagin 정리](fagin-theorem.md): NP 가 존재 2차 문장으로 적히는 유한 구조의 성질과 같다는 정리, 증거를 관계로 고르고 1차 조건으로 확인
    - [Immerman–Vardi 정리](immerman-vardi-theorem.md): 순서 있는 유한 구조에서 P 가 최소 고정점 논리와 같다는 정리, 너비 우선 탐색의 되풀이와 선형순서의 필요
  - [다항 계층](polynomial-hierarchy.md): 다항 길이 한정사를 번갈아 쓴 술어의 층 Σₖ 와 Πₖ, 한정 불 논리식의 완전성, 붕괴 정리와 Karp–Lipton 정리
- [클릭 문제](clique-problem.md): 서로 모두 이웃한 정점 집합의 최대 크기, 극대 클릭의 3^{n/3} 상한, n^{1−ε} 근사 하한과 W[1]-완전성, 숨긴 클릭
  - [Bron–Kerbosch 알고리즘](bron-kerbosch-algorithm.md): 후보 집합과 처리한 집합을 함께 갱신하는 역추적으로 극대 클릭을 하나씩 나열, 축 정점으로 얻는 최적 시간 O(3^{n/3}), 퇴화도 순서
  - [숨긴 클릭 문제](planted-clique.md): 무작위 그래프에 심은 크기 k 의 클릭 찾기, 정보 이론적 문턱 2log₂n 과 다항시간의 √n, 차수와 스펙트럼 방법, 희소 주성분 분석으로 가는 환원
- [매개변수 복잡도](parameterized-complexity.md): 실행 시간을 f(k)·n^c 로 막는 고정 매개변수 다루기 쉬움, 커널과의 동치, 정점 덮개의 분기와 커널, W 계층과 지수 시간 가설
  - [지수 시간 가설](exponential-time-hypothesis.md): 3-SAT 의 2^{o(n)} 알고리즘이 없다는 ETH 와 k-SAT 의 밑이 2 로 가는 SETH, 희소화 보조정리, 직교 벡터와 편집 거리의 세분된 하한
  - [Seese 정리](seese-theorem.md): 차수가 유계인 구조에서 고정된 1차 문장을 근방 유형의 개수로 선형 시간에 판정, 문턱 Hanf 정리와 클릭 문장의 W[1]-난해성
- [Ladner 정리](ladner-theorem.md): P ≠ NP 이면 P 에도 NP-완전에도 들지 않는 NP 언어가 있다는 정리, 느리게 자라는 덧붙이기와 중간 차수의 조밀성
- [셈 복잡도](counting-complexity.md): 해의 수를 세는 함수의 부류 #P, 해 보존 환원과 #SAT 의 완전성, 판정이 쉬운 문제의 세기와 근사 세기
  - [PP](probabilistic-polynomial-time.md): 정답 확률이 1/2 보다 조금이라도 크면 되는 무작위 다항시간 부류, 과반 충족 문제의 완전성과 차이 함수, NP 의 포함과 교집합 닫힘, P^PP = P^#P
    - [Beigel–Reingold–Spielman 정리](beigel-reingold-spielman-theorem.md): PP 가 교집합에 닫혀 있다는 정리, 부호를 근사하는 유리함수와 분모를 곱해 없앤 차이 함수
  - [셈 CSP 이분법 정리](counting-csp-dichotomy.md): 제약 만족 문제의 해의 수가 다항시간이거나 #P-완전이라는 정리, Mal'tsev 다형사상의 필요성, Creignou–Hermann 의 불 경우와 Dyer–Greenhill 의 준동형 경우, Bulatov 와 Dyer–Richerby 의 일반 이분법
    - [Holant 문제](holant-problems.md): 변에 0, 1 을 적는 배정마다 꼭짓점 signature 의 곱을 더한 합, Valiant 의 Holant 정리와 matchgate, 평면 그래프에서 완전 매칭 수로 계산하는 홀로그래픽 알고리즘. 조합론 개관의 Kasteleyn 정리를 먼저 읽는다
- [공간 복잡도](space-complexity.md): 작업 테이프 칸 수로 잰 비용, L 과 NL 과 PSPACE, Savitch 정리와 Immerman–Szelepcsényi 정리, 한정 불 논리식의 PSPACE-완전성
  - [Baker–Gill–Solovay 정리](baker-gill-solovay-theorem.md): 신탁을 붙이면 P = NP 인 경우와 P ≠ NP 인 경우가 모두 있다는 정리, PSPACE-완전 신탁과 대각선으로 만든 신탁, 상대화 장벽
- [강한 NP-완전성](strong-np-completeness.md): 수의 크기가 입력 길이의 다항식 이하여도 NP-완전으로 남는 성질, 의사다항 시간 알고리즘과 약한 NP-완전, 거리 1 과 2 의 외판원 문제, 의사다항 시간 알고리즘과 완전 다항 시간 근사 기법의 부재
- [근사 알고리즘](approximation-algorithms.md): 최적해 대신 보장된 비율의 해
  - [외판원 문제](traveling-salesman-problem.md): 모든 정점을 한 번씩 지나는 최소 가중치 순환, 일반 판본의 근사 불가능성과 Held–Karp 점화식, 최소 신장트리의 2-근사와 Christofides 의 3/2-근사
- [정점 덮개 문제](vertex-cover.md): 모든 간선의 끝점을 담는 최소 정점 집합, 이분 그래프의 König 정리, 극대 매칭의 2-근사와 Nemhauser–Trotter 반정수성, 근사 하한과 매개변수 알고리즘
  - [독립집합 문제](independent-set.md): 서로 이웃하지 않는 정점 집합의 최대 크기, 무작위 순서로 얻는 Caro–Wei 하한, 클릭에서 옮겨지는 n^{1−ε} 근사 하한, 나무폭 동적 계획법과 평면 그래프의 Baker 층 나누기, Luby 의 병렬 극대 독립집합
  - [k-중심 문제](k-center.md): 가장 먼 점까지의 거리를 최소화하는 중심 선택, 가장 먼 점 선택의 2-근사와 지배 집합으로 얻는 2−ε 하한
    - [최소 외접원](smallest-enclosing-circle.md): 점들을 모두 포함하는 가장 작은 원, 유일성과 셋 이하의 받치는 점, 무작위 순서의 Welzl 알고리즘과 기대 선형 시간, Megiddo 의 결정적 선형 시간
      - [LP 형 문제](lp-type-problems.md): 단조성과 국소성을 만족하는 값 함수, 기저와 조합 차원, 선형계획법과 최소 외접구와 최소 넓이 타원, 기저 계산과 위반 검사만 쓰는 Sharir–Welzl 알고리즘의 기대 선형 시간, Seidel 의 O(d! n) 과 지수보다 작은 상한. 최적화 개관의 선형계획법을 먼저 읽는다
        - [Clarkson 알고리즘](clarkson-algorithm.md): 제약 몇 개를 뽑은 작은 문제의 답을 어기는 제약의 가중치를 두 배로 하는 반복, 위반 집합의 기대 크기 δ(n−r)/(r+1), 답을 정하는 제약이 늘 위반 집합에 드는 것과 3δ ln n 번의 성공한 반복, 표본 크기 δ√n 의 재귀 판
- [집합 덮개 문제](set-cover.md): 남은 원소를 가장 많이 덮는 탐욕 선택의 조화수 근사비, 선형 완화의 로그 간극, (1−ε)ln n 근사 하한
  - [지배 집합 문제](dominating-set.md): 모든 정점을 자신이나 이웃으로 덮는 최소 정점 집합, 집합 덮개와의 동치와 ln n 근사, W[2]-완전성, 평면 그래프의 2^{O(√k)} 알고리즘
- [LP 반올림](lp-rounding.md): LP(linear programming) 완화로 정수 제약을 푼 뒤 정수해로 반올림하는 근사 설계
- [원시-쌍대 방법](primal-dual-method.md): 쌍대 가능해를 키워 빠듯해진 변수만 고르는 근사 설계, 완화된 상보 여유와 빈도 근사, Steiner 숲의 동시 증가와 역삭제
- [시설 배치 문제](facility-location.md): 개설 비용과 연결 비용의 합을 최소화하는 시설 선택, 삼각부등식을 쓰는 LP 반올림과 원시-쌍대 상수 근사, k-중앙값의 국소 탐색
  - [k-중앙값 문제](k-median.md): 고객에서 가장 가까운 시설까지의 거리 합을 최소화하는 k 개 시설 선택, 바꾸기 국소 탐색의 3+2/p 근사, Lagrange 완화의 6-근사, 1+2/e 근사 하한
- [PCP 정리](pcp-theorem.md): PCP(probabilistically checkable proof), 곧 상수 개의 비트만 읽는 검증과 근사 하한
- [부울 함수의 Fourier 해석](boolean-fourier.md): 초입방체 위의 Fourier 전개, 영향력과 잡음 안정성
  - [민감도 정리](sensitivity-theorem.md): 차수가 민감도의 제곱 이하라는 Huang 의 정리, 초입방체의 부호 붙은 인접 행렬과 Cauchy 끼움 정리, 블록 민감도와 결정 나무 깊이
  - [Aanderaa–Karp–Rosenberg 추측](evasiveness-conjecture.md): 자명하지 않은 단조 그래프 성질은 간선을 모두 물어야 판정된다는 추측, 짝홀 균형과 Sylow 부분군으로 증명하는 Rivest–Vuillemin 정리, 소수 거듭제곱 n 에서의 Kahn–Saks–Sturtevant 정리
- [유일게임 추측과 2-to-2 정리](unique-games.md): 최적 근사 비율을 결정하는 추측
  - [Raghavendra 정리](raghavendra-theorem.md): 유일게임 추측 아래 모든 제약 만족 문제의 최적 근사 비율이 기본 반정부호 완화의 적분 간극이라는 정리, 다섯 정점 고리의 최대 절단 4 와 완화값 4.52, 독재자 검사와 불변 원리, Goemans–Williamson 비율 0.878. 먼저 읽을 것: 그래프 개관의 최대 절단
- [최단벡터 문제](shortest-vector-problem.md): 근사율에 따라 갈리는 난해성, 최악 경우에서 평균 경우로 가는 환산
- [그래프 동형](graph-isomorphism.md): $\mathrm P$ 와 NP-완전 사이에 놓인 문제, 준다항시간 알고리즘
- [Schwartz–Zippel 보조정리](schwartz-zippel-lemma.md): 0 이 아닌 차수 d 다항식이 무작위 점에서 0 이 될 확률이 d/|S| 이하라는 상한, 다항식 항등 판정의 단측 오류 무작위 알고리즘과 Tutte 행렬의 완전 매칭 판정
  - [고립 보조정리](isolation-lemma.md): 무작위 무게 아래 최소 무게 집합이 하나뿐일 확률이 1 − m/N 이상이라는 정리, 행렬식으로 완전 매칭을 찾는 병렬 알고리즘
- [Reingold 정리](reingold-theorem.md): 무방향 연결성이 결정적 로그 공간에 든다는 정리, 거듭제곱과 지그재그 곱으로 성분을 expander 로 바꾸는 변환, SL = L
- [교대 Turing 기계](alternating-turing-machines.md): 존재 상태와 전칭 상태를 번갈아 쓰는 기계, AL = P 와 AP = PSPACE 와 APSPACE = EXPTIME, 교대 횟수로 본 다항 계층
  - [교대 오토마타](alternating-automata.md): 다음 상태를 하나 고르기와 모두 따라가기를 섞는 오토마타, 시제 논리 식의 선형 크기 번역과 비결정적 Büchi 오토마타로의 변환, 상태 수를 늘리지 않는 여집합
  - [일반화 지리 게임](generalized-geography.md): 유향 그래프 위에서 지나지 않은 정점으로 말을 옮기는 게임의 승패 판정이 PSPACE-완전이라는 Schaefer 정리, 무향 판본의 매칭 판정, 바둑과 체스의 난해성
  - [전략 훔치기 논법](strategy-stealing.md): 대칭인 유한 게임에서 나중에 두는 사람의 이기는 전략을 먼저 두는 사람이 빌려 써서 그런 전략이 없음을 보이는 증명, 역방향 귀납의 결정성과 Chomp
  - [Chomp](chomp.md): 칸과 그 오른쪽 위를 지우고 왼쪽 아래 칸을 지우는 사람이 지는 게임, 가장 큰 원소가 있는 부분순서 게임의 선수 승리, 정사각형 판과 두 줄 판의 이기는 수, 약수 게임, 부분순서 게임의 PSPACE-완전성
  - [Sprague–Grundy 정리](sprague-grundy-theorem.md): 공평 게임의 국면이 Nim 더미 하나와 동등하다는 정리, mex 로 정의한 Grundy 값과 합 게임의 배타적 논리합, Bouton 의 Nim 풀이
  - [Wythoff 놀이](wythoff-game.md): 한 무더기나 두 무더기에서 같은 수를 가져가는 두 무더기 Nim, mex 점화식과 황금비 Beatty 수열로 적히는 지는 배치
    - [일반화된 Wythoff 놀이](generalized-wythoff-game.md): 두 무더기에서 가져가는 양의 차를 t 미만으로 허용한 놀이, P 배치의 점화식과 (2 − t + √(t² + 4))/2 의 Beatty 수열, Grundy 값의 가법적 주기
  - [Misère Nim](misere-nim.md): 마지막 돌을 가져가는 사람이 지는 Nim, 큰 더미가 없는 국면에서만 갈리는 Bouton 의 판정, 합에서 Grundy 값이 쓰이지 않는 예와 misère 몫
  - [Sprouts](sprouts.md): 점을 잇고 선 위에 새 점을 찍는 평면 위의 게임, 수마다 수명이 하나 줄어 3n − 1 수 안에 끝난다는 셈, 영역마다의 Grundy 값으로 구한 승패와 여섯 주기의 꼴. 그래프 이론 개관의 평면 그래프를 먼저 읽는다
- [통신 복잡도](communication-complexity.md): 입력을 나눠 가진 두 사람이 주고받는 비트 수, 단색 직사각형과 계수 하한, 동등 판정의 무작위 규칙과 서로소 판정의 선형 하한, Karchmer–Wigderson 정리
  - [로그 계수 추측](log-rank-conjecture.md): 결정적 통신 비용이 통신 행렬 계수의 로그의 다항식 이하라는 추측, 큰 단색 직사각형과의 동치, 제곱근 계수 상한과 지수 log₃6 의 하한
    - [근사 계수](approximate-rank.md): 성분마다 정해 둔 오차 안에서 행렬을 맞추는 행렬의 가장 작은 계수, 같음 판정의 단위행렬과 2×2 행렬식 계산, 사적 동전 규약 비용의 하한, 무작위 단위벡터로 얻는 O(log N/ε²) 상한과 Alon 의 하한, 로그 근사 계수 추측의 반례
  - [이마 위의 수 모형](number-on-forehead.md): 각자 자기 입력만 못 보는 세 사람 이상의 통신, 2 비트로 끝나는 세 사람의 동등 판정, 원통 교집합 분할, 일반화 내적의 Ω(n/4ᵏ) 하한, 정확히 N 문제와 모서리 색칠, 상수 깊이 회로 하한
  - [Karchmer–Wigderson 정리](karchmer-wigderson-theorem.md): 회로 깊이가 값이 다른 두 입력의 다른 자리를 찾는 대화의 비트 수와 같다는 정리, 공식 크기와 규칙 나무의 잎 수, 단조판과 연결성의 Θ(log² n), 완전 매칭의 Ω(n) 단조 깊이 하한, Karchmer–Raz–Wigderson 추측
    - [Khrapchenko 하한](khrapchenko-bound.md): 값이 다르고 한 비트만 다른 입력 쌍의 수로 정한 De Morgan 공식 크기 하한, 패리티의 n² 과 그 등호, 측도의 상한 n²
      - [공식의 수축 지수](formula-shrinkage.md): 무작위 제한 뒤 공식의 잎 수가 p^Γ 배로 주는 지수, Subbotovskaya 의 3/2 와 Håstad 의 2, 패리티와 Andreev 함수의 공식 크기 하한
  - [질의–통신 들어올림 정리](query-to-communication-lifting.md): 색인 장치로 숨긴 입력의 통신 비용이 결정 나무 깊이에 log m 을 곱한 것과 같다는 정리, Raz–McKenzie 의 탐색 문제 판본과 단조 깊이 계층
- [NC 계층](nc-hierarchy.md): 다항 크기 polylog 깊이 균일 회로로 본 병렬 계산, NC¹ ⊆ L ⊆ NL ⊆ AC¹ 의 포함, 회로 값 문제의 P-완전성
  - [Barrington 정리](barrington-theorem.md): NC¹ 이 폭 5 의 다항 길이 분지 프로그램과 같다는 정리, S₅ 의 교환자로 계산하는 논리곱과 가해군의 한계
  - [병렬 접두 합](parallel-prefix-sum.md): 결합적 연산의 누적을 깊이 log n 에 구하는 계산. Hillis–Steele 와 Blelloch 의 두 방법, 일과 깊이, 하한, Brent 정리, 받아올림 미리 계산과 일차 점화식
- [대화형 증명](interactive-proofs.md): 무작위 질문과 대답으로 하는 검증, 합 검사 프로토콜과 $\mathrm{IP}=\mathrm{PSPACE}$
  - [Goldwasser–Kalai–Rothblum 프로토콜](gkr-protocol.md): 층마다 합 검사를 돌려 깊이가 작은 회로의 출력을 다시 계산하지 않고 검증하는 계산 위임, 다중선형 확장과 배선 술어
  - [MIP = NEXP 정리](mip-nexp.md): 통신하지 못하는 두 증명자의 대화형 증명이 비결정적 지수 시간과 같다는 정리, 신탁 검증과 다중선형 검사와 합 검사, NEXP ⊆ P/poly 이면 NEXP = MA
  - [대수화](algebrization.md): 신탁의 낮은 차수 확장을 한쪽에 주어도 성립하는 증명, IP = PSPACE 의 대수화와 P 대 NP 를 어느 쪽으로도 결정하지 못하는 대수화 장벽, 통신 하한으로 얻는 분리

## 알고리즘 설계

먼저 읽을 갈래: 계산 모형과 의미론, 복잡도와 근사 한계. 먼저 읽을 것: [위상정렬](topological-sort.md), [강연결성분](strongly-connected-components.md)(그래프 개관). 시작 문서: [동적 계획법](dynamic-programming.md).

- [동적 계획법](dynamic-programming.md): 부분문제의 DAG(directed acyclic graph) 위에서 값을 위상순으로 채운다
  - [편집 거리](edit-distance.md): 삽입, 삭제, 교체의 최소 횟수를 앞부분 쌍의 표로 $O(mn)$ 시간에 계산한다. 거리 공리와 최장 공통 부분수열, 이차 시간의 하한
    - [Hirschberg 알고리즘](hirschberg-algorithm.md): 첫 문자열의 가운데에서 두 번째 문자열을 자를 자리를 앞뒤 두 행의 거리 합으로 찾아 재귀해, 최적 정렬을 O(mn) 시간과 O(m+n) 공간에 구한다
  - [행렬 연쇄 곱셈](matrix-chain-multiplication.md): 행렬 여러 개를 곱하는 괄호 묶기 가운데 곱셈 횟수가 가장 적은 것을 구간 비용의 표로 $O(n^3)$ 시간에 찾는다. 최적 부분구조, Hu–Shing 의 삼각분할, [Catalan 수](catalan-numbers.md)만큼의 괄호 묶기
  - [Courcelle 정리](courcelle-theorem.md): 단항 2차 논리로 쓴 그래프 성질이 나무폭으로 묶인 그래프에서 선형 시간에 판정된다는 정리, 나무 오토마타로의 번역
- [탐욕 알고리즘](greedy-algorithms.md): 매 단계 기준에 따라 가장 좋아 보이는 후보를 고르고 바꾸지 않는다. 탐욕 선택 성질과 교환 논증, matroid 의 Rado–Edmonds 정리, 표준 동전 체계, 집합 덮개의 Hₙ 근사
  - [구간 스케줄링](interval-scheduling.md): 겹치지 않는 작업을 가장 많이 고르는 문제를 끝나는 시각이 이른 작업부터 고르는 탐욕으로 풀고, 가중판을 끝 순서의 점화식으로 푼다. 교환 논증과 구간 분할의 방 개수
- [2SAT](two-satisfiability.md): 리터럴이 둘인 절의 충족 가능성, 함의 그래프에서 x 와 ¬x 가 같은 강연결성분에 없다는 판정 조건과 선형 시간 배정, NL-완전성과 MAX-2SAT 의 NP-난해성
- [배낭 문제](knapsack-problem.md): 용량과 가치에 대한 두 표, 의사다항 시간과 NP-완전성, 가치 반올림의 FPTAS(fully polynomial-time approximation scheme)
  - [부분합 문제](subset-sum.md): 합이 정확히 $K$ 인 부분집합의 판정, NP-완전성과 $O(nK)$ 표, 절반씩 나눈 열거와 저밀도 실례의 격자 축소
    - [분할 문제](partition-problem.md): 정수들을 합이 같은 두 무리로 나누는 판정, 부분합 문제에서 오는 NP-완전성과 의사다항 시간 표, 가장 큰 두 수를 차로 바꾸는 Karmarkar–Karp 차분법, 탐욕 규칙의 7/6 보장, 무작위 입력에서 최적 차와 차분법의 차
      - [3-분할 문제](three-partition-problem.md): 정수 3m 개를 합이 같은 세 개짜리 묶음 m 개로 나누는 판정, 크기 조건 B/4 와 B/2, 일진법으로 적어도 어려운 강한 NP-완전성, 상자 채우기와 기계 일정의 강한 NP-어려움과 근사 기법의 부재
    - [상자 채우기 문제](bin-packing.md): 같은 용량의 상자를 가장 적게 쓰는 나눔, 크기 합의 하한, Next Fit 의 두 배와 First Fit 의 17/10, 큰 것부터 넣는 First Fit 의 11/9, 분할 문제로 하는 3/2 근사 하한, 배치 선형계획과 점근적 근사
      - [차량 경로 문제](vehicle-routing-problem.md): 창고를 떠난 차량 여러 대가 용량 안에서 고객을 나누어 돌고 돌아오는 경로들의 거리 합을 최소화하는 문제, 외판원 문제와 상자 채우기 문제를 특수 사례로 둔 NP-어려움, 두 왕복을 잇는 절약값과 Clarke–Wright 절약법, 창고 거리 합의 하한과 순회 분할, 집합 분할 정식화. 외판원 문제를 먼저 읽는다
      - [동일 병렬 기계 일정 문제](identical-machine-scheduling.md): 같은 기계 여러 대에 일을 나눠 완료 시각을 최소화하는 일정, 평균 부하와 가장 긴 일의 하한, 목록 일정의 2 − 1/m 과 LPT 규칙의 4/3 − 1/(3m), 분할 문제와 강한 NP-어려움, 상자 채우기와의 대응
        - [흐름 작업장 일정 문제](flow-shop-scheduling.md): 모든 일이 같은 순서로 기계들을 거칠 때 완료 시각을 최소화하는 순서, 두 기계의 완료 시각 공식과 하한, 교환 논증으로 하는 Johnson 규칙의 최적성, 기계 셋의 강한 NP-어려움
          - [작업장 일정 문제](job-shop-scheduling.md): 일마다 기계를 거치는 순서가 다를 때 기계별 처리 순서를 정하는 일정, 선언 그래프의 방향 선택과 가장 긴 경로, 두 기계의 Jackson 규칙, 기계 셋의 강한 NP-어려움, Muth–Thompson 10×10 입력
        - [비관련 기계 일정 문제](unrelated-machine-scheduling.md): 일마다 기계별 처리 시간이 다른 일정, 쪼갠 일을 허용한 선형계획의 하한, 꼭짓점 해의 쪼개진 일을 짝지어 붙이는 Lenstra–Shmoys–Tardos 2-근사와 3/2 근사 하한, 균일 기계의 근사 기법. LP 반올림을 먼저 읽는다
- [비교 정렬](comparison-sorting.md): 비교 횟수의 하한 $\lceil\log_2 n!\rceil$ 과 병합 정렬, 무작위 quicksort 의 기대 비교 횟수 $2n\ln n+O(n)$
  - [Yao 최소최대 원리](yao-minimax-principle.md): 무작위 알고리즘의 최악 기대 비용이 입력 분포 위 결정적 알고리즘의 평균 비용 이상이라는 부등식, von Neumann 최소최대 정리로 본 등식, 무작위 정렬과 페이지 교체의 하한
  - [Impagliazzo 하드코어 보조정리](hardcore-lemma.md): 조금 어려운 함수의 어려움이 입력의 δ 비율인 집합에 모인다는 정리, 최소최대 정리와 다수결로 하는 Nisan 의 증명, Yao XOR 보조정리
  - [이진 탐색](binary-search.md): 정렬된 배열에서 범위를 반씩 줄여 $\lceil\log_2(n+1)\rceil$ 번의 비교로 찾는다. 단조 술어의 이분법과 지수 탐색
  - [기수 정렬](radix-sort.md): 자릿수마다 안정한 계수 정렬을 되풀이해 비교 없이 $O(d(n+b))$ 시간에 정렬한다
  - [팬케이크 정렬](pancake-sorting.md): 위에서부터 몇 장을 한꺼번에 뒤집는 동작만으로 하는 정렬, 가장 큰 팬케이크부터 맨 아래로 내려 2n − 3 번 안에 정렬하는 방법, 팬케이크 수의 한계 15n/14 와 18n/11, 너비 우선 탐색으로 구한 n ≤ 10 의 값, 최소 횟수의 NP-난해성. 추상대수 개관의 Cayley 그래프를 먼저 읽는다
  - [선택 알고리즘](selection-algorithm.md): $k$ 번째로 작은 원소를 정렬 없이 찾는다. 무작위 quickselect 의 기대 비교 횟수와 중앙값의 중앙값의 최악 선형 시간
- [볼록 껍질 알고리즘](convex-hull-algorithms.md): 평면의 점을 x 좌표 순으로 정렬하고 방향 판정으로 안쪽으로 꺾이는 점을 버려 볼록 껍질을 $O(n\log n)$ 에 구한다. 포물선으로 하는 정렬 환원과 하한, 출력에 따른 $O(n\log h)$
  - [회전하는 캘리퍼스](rotating-calipers.md): 평행한 받침 직선 두 개를 볼록 다각형 둘레로 돌려 맞선 꼭짓점 쌍 3n/2 개 이하를 선형 시간에 훑는다. 지름, 너비, 넓이가 가장 작은 외접 직사각형
  - [Delaunay 삼각분할](delaunay-triangulation.md): 외접원 안에 다른 점이 없는 삼각분할, 포물면으로 올린 점의 아래쪽 볼록 껍질, 가장 작은 각의 최대화와 뒤집기 알고리즘, Voronoi 도형과의 쌍대와 최소 신장트리
- [저수지 표집](reservoir-sampling.md): 길이를 모르는 흐름을 한 번 읽으며 t 번째 원소를 확률 k/t 로 받아들여 균등한 표본 k 개를 유지한다. 가중 표집과 교체 횟수
- [Fisher–Yates 셔플](fisher-yates-shuffle.md): 뒤에서부터 각 자리를 남은 자리 가운데 하나와 맞바꿔 n! 개의 순열을 균등하게 낸다. 모든 자리에서 고르는 변형의 치우침, Sattolo 알고리즘, 앞에서부터 채우는 변형
- [별칭 방법](alias-method.md): 넓이 1/n 인 칸마다 결과를 둘까지 담은 표로 이산분포의 표본을 비교 한 번에 뽑는다. 넘치는 칸과 모자라는 칸을 짝짓는 O(n) 표 만들기, 표가 하나로 정해지지 않음, 부동소수점 오차
- [Ziggurat 알고리즘](ziggurat-algorithm.md): 감소하는 밀도의 그래프 아래를 넓이가 같은 층으로 덮고, 층 하나와 균등 난수 하나로 표본 대부분을 비교 한 번에 낸다. 층 경계의 점화식, 정확성, 비교 한 번으로 끝나는 비율, 정규분포의 꼬리. 확률밀도(확률 개관)를 먼저 읽는다
- [마스터 정리](master-theorem.md): 분할 정복 점화식 $T(n)=aT(n/b)+f(n)$ 의 차수를 $f(n)$ 과 $n^{\log_b a}$ 의 비교로 정하는 세 경우, 재귀 트리의 증명과 Akra–Bazzi 정리
  - [Strassen 알고리즘](strassen-algorithm.md): 블록 곱 일곱 번으로 $\Theta(n^{\log_2 7})$ 시간에 행렬을 곱한다. 행렬 곱셈 지수 $\omega$ 와 텐서 계수
  - [가장 가까운 점 쌍](closest-pair-of-points.md): 점을 세로선으로 반씩 나눠 양쪽 답 δ 를 구하고 폭 2δ 의 띠에서 각 점을 y 순의 다음 7 개와만 비교해 O(n log n) 에 찾는다. 원소 유일성 하한과 Rabin 의 기대 선형 시간
- [Horner 법](horner-method.md): 계수를 차례로 곱하고 더해 다항식의 값을 곱셈 n 번에 계산한다. 조립제법의 몫과 나머지, 도함수, 연산 횟수의 최적성
  - [Laguerre 법](laguerre-method.md): 나머지 근이 한곳에 모였다고 놓고 p, p′, p″ 로 근까지의 거리를 푸는 반복, 삼차 수렴과 실근 다항식에서의 전역 수렴
  - [Bairstow 법](bairstow-method.md): 실수 계수 다항식을 이차식으로 나눈 나머지의 두 계수를 Newton 법으로 0 으로 만들어 켤레 근의 쌍을 실수 계산만으로 찾는 반복, 편도함수를 주는 두 번째 조립제법과 이차 수렴
  - [다항식 수축](polynomial-deflation.md): 찾은 근의 일차 인수를 나누어 차수를 낮추는 일, 근의 오차가 남은 근을 p′(r)/p′(s) 배로 옮기는 정리, 앞으로 수축은 작은 근부터와 뒤로 수축은 큰 근부터
  - [Lill 법](lills-method.md): 계수를 길이로 직각으로 꺾어 이은 경로와 직각으로 꺾이는 광선, 끝점에 닿는 각의 −tan θ 가 근인 까닭이 Horner 점화식이라는 것, 몫의 경로와 종이접기로 푸는 삼차식
- [Jenkins–Traub 알고리즘](jenkins-traub-algorithm.md): 도함수에서 시작해 한 근의 비중을 키운 H 다항식으로 걸음을 정하는 세 단계 반복, 동반행렬의 역반복과의 대응, 고정 이동의 선형 수렴과 가변 이동의 1+φ 차 수렴, 작은 근부터 찾는 순서
- [Graeffe 근 제곱법](graeffe-method.md): p(x)p(−x) 로 근을 제곱한 다항식을 거듭 만들어 계수의 비에서 근의 크기를 읽는 방법, 크기가 다른 근의 분리와 넘침
- [Bernoulli 법](bernoulli-method.md): 다항식의 계수로 세운 선형 점화식의 이웃한 항의 비로 가장 큰 근을 구하는 방법, 초깃값이 주는 계수 1/p′(r), 근의 비의 수렴률, 동반행렬의 거듭제곱법
- [Vincent–Collins–Akritas 알고리즘](vincent-collins-akritas.md): 구간을 (0,∞) 로 펴는 변환 뒤의 계수 부호 변화로 근의 개수를 가늠하며 구간을 반씩 나누어 실근을 하나씩 가두는 방법, 원 하나와 원 둘 정리, 중근이 없을 때의 종료
- [Durand–Kerner 법](durand-kerner-method.md): 다항식의 근 n 개를 함께 들고 다니며 Weierstrass 보정만큼 동시에 옮기는 반복, 근의 합의 보존, Vieta 연립방정식의 Newton 법과 이차 수렴
  - [Aberth 법](aberth-method.md): 다른 근삿값들의 일차 인수로 나눈 함수에 Newton 법을 써서 근삿값끼리 같은 근으로 몰리지 않게 하는 동시 반복, 삼차 수렴, Gauss–Seidel 꼴, MPSolve 의 초깃값
- [구간 산술](interval-arithmetic.md): 수 대신 참값을 담는 구간으로 계산하는 방법, 바깥 반올림과 포함 정리, 의존성 문제, 근의 존재를 증명하는 구간 Newton 법
- [Karatsuba 곱셈](karatsuba-multiplication.md): 절반 자리 곱 세 번으로 $\Theta(n^{\log_2 3})$ 시간에 정수를 곱한다. 다항식 보간으로 본 꼴과 Toom–Cook 곱셈
- [최단경로](shortest-paths.md): Bellman–Ford, Dijkstra, 고정점으로서의 최단거리
  - [A* 탐색](a-star-search.md): 온 거리에 남은 거리의 어림값을 더한 값으로 확정 순서를 정하는 최단경로 탐색, 허용 가능성과 일관성, 일관적 어림 함수와 재가중 Dijkstra 의 동치, 최적성, 어림값이 클수록 줄어드는 확정 정점
  - [양방향 탐색](bidirectional-search.md): 출발점과 목적지에서 Dijkstra 알고리즘을 번갈아 돌려 잇는 최단경로 탐색, 처음 만난 정점에서 멈추면 틀리는 예, 기록한 경로 길이와 두 대기열 최솟값의 합으로 정한 멈춤 조건과 그 정확성, 확인하는 정점 수
  - [최소 평균 순환](minimum-mean-cycle.md): 비용 합을 간선 수로 나눈 평균이 가장 작은 순환, 걸음 수별 최단 비용으로 계산하는 Karp 공식, 음수 순환 판정과의 관계, max-plus 고윳값과 주기적 일정
    - [max-plus 대수](max-plus-algebra.md): 최댓값을 덧셈, 덧셈을 곱셈으로 둔 행렬 계산, 거듭제곱과 가장 무거운 걸음, 고윳값이 최대 순환 평균이라는 정리, 거듭제곱의 주기성, 열차 시간표와 이산 사건 시스템
- [세분 복잡도](fine-grained-complexity.md): 3SUM, 모든 쌍 최단경로, 직교 벡터의 세 가설과 지수를 보존하는 환원, 세 점 공선과 음수 삼각형과 편집 거리의 하한
  - [OMv 가설](omv-hypothesis.md): 미리 받은 부울 행렬에 하나씩 오는 벡터를 곱하는 문제의 n^{3−ε} 하한 가설, OuMv 로의 환원, 동적 그래프 자료구조의 갱신과 질의 시간 하한
- [3SUM 문제](3sum.md): 합이 0 인 세 정수의 판정, 두 포인터의 O(n²) 와 3SUM 가설, 결정 나무의 깊이, 세 점 공선과 삼각형 나열로 가는 환원
  - [k-SUM 문제](k-sum.md): 합이 0 인 k 개의 판정, 중간에서 만나기의 n^{⌈k/2⌉} 알고리즘, 모든 k 에서의 n^{o(k)} 알고리즘이 지수 시간 가설을 깨는 환원, 선형 결정 나무의 깊이
- [고속 Fourier 변환](fft.md): 분할정복으로 길이 $n$ 수열의 Fourier 계수를 $O(n\log n)$ 에 계산한다
  - [Schönhage–Strassen 알고리즘](schonhage-strassen.md): 조각의 합성곱을 $\mathbb Z/(2^K+1)\mathbb Z$ 위의 고속 Fourier 변환으로 계산해 $N$ 비트 정수를 $O(N\log N\log\log N)$ 에 곱한다
  - [Walsh–Hadamard 변환](walsh-hadamard-transform.md): 성분이 ±1 인 Sylvester–Hadamard 행렬을 곱하는 변환, 둘씩 더하고 빼는 단계 n 번으로 하는 고속 변환, 역변환, (Z/2)ⁿ 위의 Fourier 변환과 배타적 논리합 합성곱, 부울 함수 계수와 빠른 차원 축소. 조합론 개관의 Hadamard 행렬을 먼저 읽는다
  - [Gauss 구적](gaussian-quadrature.md): 노드와 가중치를 함께 풀어 함수 호출 $n$ 번으로 차수 $2n-1$ 까지 정확한 적분
- [Johnson–Lindenstrauss 보조정리](johnson-lindenstrauss-lemma.md): 점 n 개를 무작위 선형사상으로 O(ε⁻² log n) 차원에 옮겨 모든 거리의 제곱을 1±ε 배 안에 두는 정리, 카이제곱 꼬리와 합집합 상한, 차원의 최적성과 고속 변환
  - [Bourgain 매장 정리](bourgain-embedding-theorem.md): 점 n 개의 거리 공간을 무작위 점 집합까지의 거리를 좌표로 삼아 ℓ₁ 과 ℓ₂ 에 왜곡 O(log n) 으로 옮기는 정리, Fréchet 좌표, O(log² n) 차원, Expander 그래프의 Ω(log n) 하한
    - [확률적 나무 매장](probabilistic-tree-embedding.md): 거리를 줄이지 않는 나무들 위의 분포로 평균 왜곡 O(log n) 을 얻는 FRT 정리, 무작위 순서와 반지름의 계층 분해, 고리의 간선 하나를 지우는 예, 근사 알고리즘과 망각 경로 배정
  - [음형 거리](negative-type-metrics.md): 거리의 제곱이 Euclid 거리의 제곱으로 적히는 거리, 둔각이 없는 점 배치, ℓ₁ 거리의 포함, Goemans–Linial 추측의 반례, Arora–Lee–Naor 매장과 ARV 구조 정리
- [빠른 다중극 방법](fast-multipole-method.md): 입자 N 개의 퍼텐셜 합을 사분 나무의 다중극 전개와 국소 전개로 O(N) 에 근사하는 알고리즘, 전개의 오차 상한, 전개의 이동. 선형대수 개관의 계층 행렬과 해석 개관의 Green 함수를 먼저 읽는다

## 자료구조

먼저 읽을 갈래: 알고리즘 설계. 시작 문서: [분할상환 분석](amortized-analysis.md).

- [분할상환 분석](amortized-analysis.md): 연산 여러 번의 총비용으로 연산 하나의 비용을 정한다. 총합 방법, 회계 방법, 퍼텐셜 방법
  - [Misra–Gries 알고리즘](misra-gries.md): 계수기 $k-1$ 개로 스트림을 한 번 읽으며 서로 다른 항목 $k$ 개를 함께 지워, 빈도가 $n/k$ 를 넘는 항목을 모두 남긴다. 과소 추정 $n/k$ 이하와 요약의 합치기
  - [온라인 알고리즘](online-algorithms.md): 앞으로 올 입력을 모른 채 결정하는 알고리즘을 미래를 아는 최적과 비교하는 경쟁비, 스키 대여의 2−1/B 와 e/(e−1), 페이지 교체의 LRU 와 마킹 알고리즘
    - [목록 갱신 문제](list-update-problem.md): 요청된 항목을 앞에서부터 찾는 목록의 순서 바꾸기, 엇갈린 쌍을 퍼텐셜로 쓴 맨 앞으로 옮기기의 2 경쟁성, 결정적 하한 2−2/(n+1), 맞바꾸기와 빈도 세기의 비경쟁성, BIT 와 COMB
    - [k 서버 문제](k-server-problem.md): 거리 공간에 놓인 서버 k 개를 요청으로 보내는 문제, 결정적 하한 k, 직선과 나무의 이중 덮기, 일 함수 알고리즘의 2k−1, 무작위 k 서버 추측의 반증
- [서로소 집합 자료구조](union-find.md): 경로 압축과 랭크 병합, 역 Ackermann 함수 상한
- [균형 이진 탐색 트리](balanced-binary-search-trees.md): 회전으로 높이를 로그로 유지하는 조건과 분할상환 분석
  - [최적 이진 탐색 트리](optimal-binary-search-trees.md): 키마다 찾는 확률이 주어질 때 기대 비교 횟수가 가장 작은 트리를 구간 점화식으로 찾는다. Knuth 의 뿌리 단조성으로 줄인 O(n²) 시간, 사각 부등식, Hu–Tucker 의 잎 부호
  - [k-d 트리](k-d-trees.md): 좌표를 번갈아 기준으로 삼아 점을 반씩 가르는 이진 트리, 직교 범위 질의 $O(n^{1-1/k}+m)$ 과 최근접 이웃 질의
    - [Barnes–Hut 알고리즘](barnes-hut-algorithm.md): 먼 별 무리를 질량중심 한 점으로 바꾸는 사분 나무 위의 중력 근사, 여는 조건, 질량중심 근사의 제곱 오차, O(N log N) 계산량, 빠른 다중극 방법과의 비교
  - [범위 트리](range-trees.md): x 순 탐색 트리의 마디마다 y 순 배열을 붙여 직교 범위 질의를 $O(\log^2 n+m)$ 에 한다. 분수 연쇄로 $O(\log n+m)$
  - [구간 트리](interval-trees.md): 왼쪽 끝점을 키로 한 탐색 트리의 마디마다 부분 트리의 가장 큰 오른쪽 끝점을 적어 겹치는 구간을 찾는다
  - [Bentley–Ottmann 알고리즘](bentley-ottmann.md): 세로선을 쓸며 이웃한 선분끼리만 교차를 확인해 교점 k 개를 O((n+k) log n) 에 모두 찾는다. 사건 큐와 상태 트리, 교점 존재 판정과 단순 다각형 판정
    - [Voronoi 도형](voronoi-diagrams.md): 각 점이 가장 가까운 곳을 모은 영역들로 평면을 나눈 그림, 빈 원 조건과 Delaunay 삼각분할과의 쌍대, 꼭짓점 2n−5 와 변 3n−6, 포물선 해변선을 쓰는 Fortune 쓸기의 O(n log n), 정렬로부터의 하한. 알고리즘 설계 갈래의 Delaunay 삼각분할을 먼저 읽는다
      - [멱 도형](power-diagrams.md): 사이트마다 원을 두고 거리의 제곱에서 반지름의 제곱을 뺀 값으로 나눈 평면, 근축 경계와 빈 영역, 정규 삼각분할과 포물면 올리기, 영역 질량을 정하는 가중치와 [반이산 최적 수송](semi-discrete-optimal-transport.md)
      - [Apollonius 도형](apollonius-diagrams.md): 중심까지의 거리에서 반지름을 뺀 값으로 원들에 배정해 나눈 평면, 쌍곡선 가지 경계와 빈 영역, 세 원에 접하는 원의 중심인 꼭짓점, 원뿔 포락면과 Fortune 쓸기, Johnson–Mehl 결정 성장
      - [가장 먼 점 Voronoi 도형](farthest-point-voronoi-diagrams.md): 각 점이 가장 먼 곳을 모은 영역들로 평면을 나눈 그림, 볼록 껍질의 꼭짓점만 영역을 갖는 것과 트리 구조, 위쪽 껍질로 얻는 가장 먼 점 Delaunay 삼각분할, 꼭짓점이나 변의 중점에 놓이는 최소 외접원의 중심. 복잡도 갈래의 최소 외접원을 먼저 읽는다
      - [중심축](medial-axis.md): 경계에서 가장 가까운 점이 둘 이상인 점들의 모임, 최대 내접 원판과 중심축 변환, 각의 이등분선과 포물선 호로 된 다각형의 중심축, 선형 시간 계산, 경계의 작은 변화에 대한 민감성
        - [직선 골격](straight-skeleton.md): 변을 같은 속도로 안쪽으로 옮긴 파면의 꼭짓점 자취, 변 사건과 분할 사건, 선분만으로 된 호와 중심축과의 차이, 볼록 다각형에서의 일치, 면 n 개·마디 n−2 개·호 2n−3 개의 나무, 지붕 설계와 오프셋
    - [다각형 삼각분할](polygon-triangulation.md): 단순 다각형을 대각선으로 자른 삼각형 n−2 개, 두 귀 정리와 귀 자르기의 O(n²), 단조 다각형으로 나누는 쓸기의 O(n log n), Chazelle 의 선형 시간, 삼각분할의 세 색칠로 증명하는 미술관 정리
      - [미술관 정리](art-gallery-theorem.md): 벽 n 개의 미술관을 경비원 ⌊n/3⌋ 명이 지킨다는 Chvátal 정리, 빗 모양의 하한, 삼각분할의 세 색 칠하기를 쓰는 Fisk 의 증명, 직교 다각형의 ⌊n/4⌋ 와 구멍이 있는 경우, 최소 경비원 계산의 난도. 그래프 개관의 그래프 색칠을 먼저 읽는다
        - [직교 미술관 정리](orthogonal-art-gallery-theorem.md): 벽이 가로와 세로뿐인 미술관을 경비원 ⌊n/4⌋ 명이 지킨다는 Kahn–Klawe–Kleitman 정리, 빗 모양의 하한, 볼록 사각분할과 네 색 칠하기
  - [영속 자료구조](persistent-data-structures.md): 갱신 전의 판을 남겨 두는 자료구조, 경로 복사와 뚱뚱한 마디, 분할상환 상수 공간의 마디 복사, 평면 점 위치
    - [점 위치 찾기](point-location.md): 선분으로 나눈 평면에서 질의점이 든 칸을 O(log n) 시간에 찾는 자료구조, 세로 띠 방법, 영속 탐색 트리로 줄인 O(n) 저장량, Kirkpatrick 계층, 비교 하한. 그래프 개관의 평면 그래프를 먼저 읽는다
      - [사다리꼴 분할](trapezoidal-maps.md): 끝점의 세로 연장선을 가장 가까운 선분에서 멈춰 평면을 나눈 조각들, 조각 3n+1 개 이하, 끝점 노드와 선분 노드의 탐색 구조, 무작위 점진 구성과 거꾸로 보는 분석의 기대 O(n) 크기와 O(log n) 질의, Seidel 의 다각형 삼각분할
  - [B 트리](b-trees.md): 마디마다 키를 $t-1$ 개에서 $2t-1$ 개 두어 높이를 $\log_t n$ 으로 묶고 블록 읽기 $O(\log_B n)$ 번에 찾는다. 외부 메모리 하한과 2-3-4 트리
- [van Emde Boas 트리](van-emde-boas-trees.md): 비트를 위아래 절반으로 갈라 재귀해 정수의 다음 원소 찾기를 $O(\log\log u)$ 시간에 한다
- [Splay 트리](splay-trees.md): 접근한 노드를 zig-zig 와 zig-zag 회전으로 뿌리까지 올리는 이진 탐색 트리, 접근 보조정리와 정적 최적성, 동적 최적성 추측
- [이진 힙](binary-heaps.md): 부모의 키가 자식의 키 이하인 완전 이진 트리를 배열에 두어 우선순위 큐를 구현한다. 선형 시간 구성과 힙 정렬
  - [이항 힙](binomial-heaps.md): 크기가 2 의 거듭제곱인 힙 트리들로 우선순위 큐를 나타내 합치기를 이진수 덧셈처럼 $O(\log n)$ 에 한다. 이항 트리의 깊이별 마디 수
  - [왼쪽 치우침 힙](leftist-heaps.md): 오른쪽 끝 경로가 로그 길이가 되게 기울인 힙 트리로 합치기를 $O(\log n)$ 에 한다. 기울어진 힙의 분할상환 분석
  - [Fibonacci 힙](fibonacci-heaps.md): 정리를 최솟값 삭제까지 미뤄 키 감소를 분할상환 상수 시간에 한다. 연쇄 자르기와 차수의 상한
    - [짝짓기 힙](pairing-heaps.md): 나무 한 그루에 원소를 두고 최솟값 삭제 때 자식들을 둘씩 짝지어 잇는다. 최솟값 삭제의 분할상환 $O(\log n)$ 과 키 감소의 $\Omega(\log\log n)$ 하한
      - [순위 짝짓기 힙](rank-pairing-heaps.md): 반나무에 순위를 두고 순위가 같은 것끼리만 이어 키 감소를 분할상환 O(1) 에 한다. 2형 순위 규칙과 [Fibonacci 수](fibonacci-numbers.md) 크기 하한, 연쇄 자르기 없는 순위 고치기
- [트립](treaps.md): 키마다 무작위 우선순위를 붙여 키로는 탐색 트리, 우선순위로는 힙인 트리를 유지한다. 조상 확률 1/(|i−j|+1) 과 기대 깊이 2 ln n, 분할과 병합
- [스킵 리스트](skip-lists.md): 동전 던지기로 높이를 정한 정렬 목록의 층으로 찾기와 삽입을 기대 로그 시간에 한다
- [세그먼트 트리](segment-trees.md): 배열을 반씩 나눈 구간마다 결합적 연산의 값을 저장해 구간 질의와 갱신을 $O(\log n)$ 에 한다. 지연 전파와 Fenwick 트리
  - [구간 최솟값 질의](range-minimum-query.md): 고정된 배열의 구간 최솟값 자리를 묻는 질의, 희소 표, Cartesian 트리와 LCA 의 동치, 선형 전처리와 상수 질의
  - [Wavelet 트리](wavelet-trees.md): 글자 범위를 반씩 나누는 트리의 마디마다 비트열을 두어 문자열을 저장하고, 비트열의 rank 와 select 로 글자 읽기, 세기, 찾기, 구간의 k 번째 값을 $O(\log\sigma)$ 에 답한다
  - [Heavy-light 분해](heavy-light-decomposition.md): 부분트리가 큰 자식으로 가는 간선을 이어 트리를 경로로 쪼개고, 어떤 경로든 쪼갠 경로 $O(\log n)$ 개만 지나게 해 세그먼트 트리로 경로 질의를 $O(\log^2 n)$ 에 답한다
- [트라이](tries.md): 간선마다 글자를 붙인 트리로 문자열을 그 길이만큼의 단계에 찾는다. 압축 트라이와 접미사 트리, 무작위 트라이의 깊이 $\log_2 n+O(1)$
  - [Aho–Corasick 알고리즘](aho-corasick.md): 트라이에 실패 링크를 두어 패턴 여러 개를 본문 한 번 읽기로 $O(L+n+z)$ 시간에 찾는다
- [접미사 배열](suffix-arrays.md): 접미사를 사전순으로 정렬한 시작 위치의 배열, 접두사 배가로 만들기와 선형 시간 LCP(longest common prefix) 배열
  - [Burrows–Wheeler 변환](burrows-wheeler-transform.md): 정렬한 순환 이동의 마지막 글자를 모은 가역 변환, LF 사상으로 하는 역변환과 역방향 검색
  - [접미사 오토마톤](suffix-automaton.md): 끝나는 자리의 집합이 같은 부분문자열을 한 상태로 합친 가장 작은 DFA, 상태 2n−1 개 이하와 온라인 선형 시간 구성, 접미사 링크 트리
- [범용 해시족](universal-hashing.md): 무작위로 고른 함수의 충돌 확률이 $1/m$ 이하인 족, Carter–Wegman 족과 완전 해싱
  - [Rabin–Karp 알고리즘](rabin-karp.md): 무작위 밑의 다항식 해시를 창마다 상수 시간에 굴려 패턴을 기대 $O(n+m)$ 시간에 찾는다. 충돌 확률 $(m-1)/p$
  - [Bloom 필터](bloom-filters.md): 비트 배열과 해시 함수 $k$ 개로 원소 여부에 답한다. 거짓 양성 확률과 최적의 $k$, 공간의 하한
  - [MinHash](minhash.md): 무작위 순서에서 두 집합의 맨 앞 원소가 같을 확률이 Jaccard 유사도라는 성질로 겹침을 짧은 요약으로 추정한다. 띠 나누기
  - [HyperLogLog](hyperloglog.md): 해시값의 처음 1 의 자리를 묶음마다 최댓값으로 기록하고 조화평균으로 서로 다른 원소 수를 추정한다. 상대 표준오차 1.04/√m
- [Count-Min 스케치](count-min-sketch.md): 해시 함수 $d$ 개의 계수기 표에서 최솟값을 읽어 스트림의 빈도를 고정된 메모리로 추정한다
  - [AMS 스케치](ams-sketch.md): 항목마다 무작위 부호를 더한 계수기의 제곱으로 빈도 제곱합 F₂ 를 추정한다. 4 중 독립 부호와 분산 2F₂², 평균과 중앙값, 조인 크기와 Count 스케치
- [해시 테이블](hash-tables.md): 체이닝과 개방 주소법, 균등 해싱에서 탐사 횟수의 기댓값 $1/(1-\alpha)$ 와 선형 탐사, 크기 두 배 늘리기의 분할상환 비용
  - [뻐꾸기 해싱](cuckoo-hashing.md): 키마다 두 칸 가운데 하나에만 두어 찾기를 최악의 경우에도 두 번의 조회로 끝낸다. 뻐꾸기 그래프와 적재율의 문턱
    - [뻐꾸기 필터](cuckoo-filters.md): 원소의 짧은 지문을 두 칸 가운데 하나에 두고 다른 칸을 지문만으로 계산해, 원소 여부 질의에 답하면서 지우기를 지원한다. 거짓 양성 확률 2b/2ᶠ 와 원소당 비트 수
  - [y-fast 트라이](y-fast-tries.md): 접두사를 길이별 해시 테이블에 두고 길이에 대해 이진 탐색해, 공간 $O(n)$ 에서 다음 원소를 $O(\log\log u)$ 에 찾는다
  - [일관 해싱](consistent-hashing.md): 키와 서버를 같은 원 위에 해시해 키를 시계 방향 다음 서버에 맡긴다. 서버를 더할 때 옮겨지는 키의 비율 1/(n+1), 가장 바쁜 서버의 몫 Hₙ/n 과 가상 노드
  - [몫 필터](quotient-filter.md): 지문의 앞부분을 칸 번호로 쓰고 뒷부분만 선형 탐사로 저장해 칸마다 세 비트로 런을 복원한다. 거짓 양성 상한 α2⁻ʳ, 지문을 꺼내 하는 합치기와 크기 늘리기
- [동적 연결성](dynamic-connectivity.md): 간선 삽입과 삭제 아래에서 연결성 질의
- [Link-cut tree](link-cut-trees.md): splay 트리로 구현한 동적 숲, 경로 질의

## 암호

먼저 읽을 갈래: 복잡도와 근사 한계. 먼저 읽을 것: [Fermat–Euler 정리](fermat-euler-theorem.md), [중국인의 나머지 정리](chinese-remainder-theorem.md)(정수론 개관). 시작 문서: [RSA 암호](rsa-cryptosystem.md).

- [RSA 암호](rsa-cryptosystem.md): RSA(Rivest–Shamir–Adleman), 소인수분해의 난해성 위에 세운 공개키 암호
- [이산로그](discrete-logarithm.md): 순환군의 이산로그 문제와 키 교환
- [일방향 함수](one-way-functions.md): 무작위 입력의 역산이 무시할 만한 확률로만 성공하는 함수, 하드코어 비트
- [유사난수 생성기](pseudorandom-generators.md): 다음 비트 예측 불가능성, 혼성 논증, 일방향 함수와의 동치
  - [약속 방식](commitment-schemes.md): 숨김성과 구속성, Pedersen 약속과 Naor 약속
  - [영지식 증명](zero-knowledge-proofs.md): 참이라는 사실 말고는 아무것도 넘기지 않는 대화형 증명, Schnorr 프로토콜
  - [암호 해시 함수](cryptographic-hash-functions.md): 충돌 저항성과 생일 한계, Merkle–Damgård 구성
  - [전자서명](digital-signatures.md): 선택 메시지 공격에 대한 위조 불가능성, Lamport 서명과 Schnorr 서명
  - [의미론적 안전성](semantic-security.md): 구별 불가능성 게임, 결정적 암호화의 불가능성, ElGamal 암호
  - [Nisan–Wigderson 생성기](nisan-wigderson-generator.md): 어려운 함수와 조합적 설계로 만든 생성기, 회로 하한에서 BPP = P 로 가는 탈무작위화
  - [쉬운 증거 보조정리](easy-witness-lemma.md): NEXP 가 다항 크기 회로를 가지면 NEXP 검증기의 증거가 작은 회로의 진리표로 쓰인다는 정리, 어려운 증거로 하는 MA 의 탈무작위화와 NEXP = MA 동치
  - [Williams 정리](williams-theorem.md): NEXP 가 ACC⁰ 에 들지 않는다는 하한, 전수 조사보다 빠른 회로 충족 가능성 판정과 비결정적 시간 계층의 모순, 대칭 함수와 AND 의 꼴로 바꾸는 ACC⁰ 구조 정리
  - [자연 증명](natural-proofs.md): 구성적이고 넓은 성질로 하는 회로 하한 논증, 유사난수 함수가 있으면 다항 크기 회로 하한을 줄 수 없다는 Razborov–Rudich 정리
- [격자 기반 후양자 암호](post-quantum-cryptography.md): LWE(learning with errors)와 SIS(short integer solution), 양자 알고리즘에 견디는 가정
  - [완전동형암호](homomorphic-encryption.md): 암호문 위에서 덧셈과 곱셈, 잡음 관리와 부트스트래핑
  - [쌍선형 암호](pairing-based-cryptography.md): 타원곡선의 쌍선형 사상과 신원 기반 암호
  - [초특이 동종사상 그래프](supersingular-isogeny-graphs.md): SIDH(supersingular isogeny Diffie–Hellman), 동종사상 그래프 위의 걷기를 어려운 문제로 삼는 가정

## 대수와 수론의 계산

먼저 읽을 갈래: 암호. 먼저 읽을 것: [원시근](primitive-roots.md)(정수론 개관). 시작 문서: [오류정정부호](error-correcting-codes.md).

- [오류정정부호](error-correcting-codes.md): 부호의 구성과 복호 알고리즘, 거리와 한계
- [ISBN 검사 숫자](isbn-check-digit.md): 자리마다 다른 무게를 곱한 합으로 검사 숫자를 정한다. 열 자리 ISBN 의 법 11 은 숫자 하나의 실수와 두 숫자가 바뀐 실수를 모두 잡고, 열세 자리 ISBN 의 무게 1 과 3 은 차가 5 인 두 숫자가 바뀐 것을 놓친다. 정수의 합동(정수론 개관)을 먼저 읽는다
  - [IBAN 검사 숫자](iban-check-digits.md): ISBN 의 법 11 이 기호 X 를 따로 써야 하는 것을, 두 자리에 담기는 소수 97 로 피한다. IBAN 의 앞 네 글자를 뒤로 옮기고 글자를 두 자리 수로 바꾼 정수를 97 로 나눈 나머지가 1 이 되게 한다. 검사 숫자 자리를 00 으로 두고 구한 나머지가 r 이면 검사 숫자는 98 − r 이다. 숫자 하나의 실수와 이웃한 두 숫자가 바뀐 실수를 모두 잡는 까닭, 긴 정수를 몇 자리씩 끊어 나머지를 이어 붙이며 97 로 나누는 계산
- [Luhn 알고리즘](luhn-algorithm.md): 오른쪽에서 짝수째 자리를 두 배로 셈해 더한 합으로 검사 숫자를 정한다. 숫자 하나의 실수를 모두, 이웃한 두 숫자가 바뀐 실수는 09 와 90 말고 모두 잡는다. 정수의 합동(정수론 개관)을 먼저 읽는다
- [Verhoeff 알고리즘](verhoeff-algorithm.md): 숫자를 이면체군 D₅ 의 원소로 보고 자리마다 순열을 거쳐 곱해 검사 숫자를 정한다. 이웃한 두 숫자가 바뀐 실수를 모두 잡는 까닭, 쌍둥이 실수. 군(추상대수 개관)을 먼저 읽는다
  - [Damm 알고리즘](damm-algorithm.md): 대각선이 0 인 약한 완전 반대칭 준군의 표 하나로 번호를 접어 검사 숫자를 정한다. 숫자 하나의 실수와 이웃한 두 숫자가 바뀐 실수를 모두 잡는 까닭, 앞에 붙인 0. Latin 방진(조합론 개관)을 먼저 읽는다
- [선형 되먹임 자리이동 레지스터](linear-feedback-shift-registers.md): 칸을 밀며 일차결합을 되먹이는 장치, 원시 특성다항식이 주는 최대 주기 qⁿ − 1 과 최대 길이 수열의 균형과 자기상관
- [Berlekamp–Massey 알고리즘](berlekamp-massey.md): 수열을 만족하는 가장 짧은 선형 점화식을 불일치 보정으로 찾는다. 길이 정리와 처음 2L 항의 유일성
  - [Wiedemann 알고리즘](wiedemann-algorithm.md): 스칼라 수열 uᵀAⁱb 의 최소 점화식으로 희소 선형계를 행렬-벡터 곱만으로 푼다. 블록판과 인수분해의 선형대수
- [Schoof–Elkies–Atkin 알고리즘](sea-algorithm.md): 유한체 위 타원곡선의 점 개수를 다항시간에 센다
  - [Kedlaya 알고리즘](kedlaya-algorithm.md): Monsky–Washnitzer 코호몰로지로 Frobenius 대각합을 계산한다
- [Pratt 증명서](pratt-certificate.md): 곱셈군의 생성원과 p − 1 의 인수분해를 재귀적으로 모은 소수의 짧은 증명서, 소수 판정이 NP ∩ coNP 에 든다는 것
- [Todd–Coxeter 알고리즘](todd-coxeter.md): 군의 표시에서 잉여류를 열거해 부분군의 지표를 구한다
- [Barvinok 알고리즘](barvinok-algorithm.md): 유리 다면체의 격자점 개수를 뿔의 생성함수로 바꾸어 고정 차원에서 다항시간에 센다

## 양자 계산

먼저 읽을 갈래: 대수와 수론의 계산. 시작 문서: [양자 회로](quantum-circuits.md).

- [양자 회로](quantum-circuits.md): 큐비트의 텐서곱 공간 위 유니터리 게이트와 측정, 보편 게이트 집합과 BQP(bounded-error quantum polynomial time)
  - [Deutsch–Jozsa 알고리즘](deutsch-jozsa-algorithm.md): 상수 함수와 균형 함수를 위상 질의 한 번과 Hadamard 변환으로 가르는 양자 알고리즘, 결정적 고전 질의 하한 2^(n-1)+1 과 Bernstein–Vazirani 문제
  - [보손 표본추출](boson-sampling.md): 광자 n 개가 선형 광학 회로를 지나 나오는 출력 배치의 분포에서 표본을 뽑는 문제, 확률이 부분행렬 영구식의 절댓값 제곱이라는 공식, 정확한 고전 표본추출이 다항 계층을 무너뜨린다는 Aaronson–Arkhipov 정리
    - [Gauss 보손 표본추출](gaussian-boson-sampling.md): 압착 진공을 광학 회로에 넣어 센 광자 수의 분포, 출력 확률이 부분행렬 hafnian 의 절댓값 제곱이라는 공식, [Takagi 분해](takagi-factorization.md)로 그래프를 부호화해 완전 매칭이 많은 부분그래프를 뽑는 방법
      - [토론토니안](torontonian.md): 문턱 검출기의 클릭 배치 확률을 주는 행렬 함수, 진공 확률의 행렬식 공식과 포함배제로 얻는 2^N 항의 유한합, hafnian 무한합과의 관계
    - [Clifford–Clifford 알고리즘](clifford-clifford-algorithm.md): 광자를 하나씩 출구에 놓아 보손 표본추출의 분포에서 정확한 표본을 뽑는 고전 절차, 열 정규직교성에서 오는 주변확률 공식, 무작위 열 순서로 얻는 정확성과 O(n2^n+mn²) 시간
  - [후선택 양자 계산](postselected-quantum-computation.md): 정해 둔 큐비트가 1 인 실행만 남기는 양자 회로의 계산 모형, 해의 과반을 묻는 부류 PP 의 정의, PostBQP=PP 라는 Aaronson 정리, PP 의 교집합 닫힘과 양자 회로 표본추출의 고전적 어려움
    - [IQP 회로](iqp-circuits.md): Hadamard 층 사이에 대각 게이트만 둔 회로, 진폭이 삼차 위상 다항식의 부호 합이라는 식, 후선택 IQP 와 PP 의 일치에서 오는 고전 표본추출의 어려움, 반집중과 평균 경우 추측
    - [무작위 회로 표본추출](random-circuit-sampling.md): 무작위로 고른 회로의 출력 비트열을 뽑는 문제, 표본의 이상적 확률로 재는 선형 교차 엔트로피, Porter–Thomas 분포와 반집중, 평균 경우 #P-난해성과 텐서망 흉내
- [Simon 알고리즘](simon-algorithm.md): 숨은 비트열 s 와 직교하는 비트열을 질의 한 번에 하나씩 뽑아 일차연립방정식으로 s 를 구하는 양자 알고리즘, 고전 질의 하한 2^(n/2) 와의 지수 격차
- [Shor 알고리즘](shor-algorithm.md): 위수 찾기와 양자 Fourier 변환으로 소인수분해와 이산로그를 다항 시간에 푸는 양자 알고리즘
- [양자 위상 추정](quantum-phase-estimation.md): 조건부 유니터리의 거듭제곱으로 고윳값의 위상을 보조 큐비트에 옮기고 역 양자 Fourier 변환으로 그 이진 전개를 읽는 절차, 성공 확률 4/π² 하한과 정밀도 비트 수
- [변분 양자 고유값 풀이](variational-quantum-eigensolver.md): 매개변수 회로의 에너지를 측정으로 어림하고 고전 최적화로 줄여 가장 작은 고윳값을 찾는 방법, 매개변수 이동 규칙과 barren plateau
- [해밀토니언 시뮬레이션](hamiltonian-simulation.md): 시간 발전 e^(−iHt) 를 항마다의 짧은 발전을 번갈아 적용한 회로로 근사하는 문제, 교환자로 잡는 Trotter 오차와 Suzuki 고차 공식, 빨리 감기 불가능성, BQP 완전성
  - [Harrow–Hassidim–Lloyd 알고리즘](harrow-hassidim-lloyd.md): 위상 추정으로 읽은 고윳값에 따라 보조 큐비트를 돌려 A⁻¹|b⟩ 에 비례하는 상태를 만드는 양자 알고리즘, 조건수 κ 에 대한 의존과 출력 상태의 제약
  - [양자 신호 처리](quantum-signal-processing.md): 신호 회전 사이에 위상 회전을 끼워 행렬 원소를 원하는 다항식으로 만드는 방법, 도달 가능한 다항식의 조건, 블록 인코딩과 고윳값 변환, 최적 질의의 해밀토니언 시뮬레이션
  - [국소 해밀토니언 문제](local-hamiltonian-problem.md): 국소 항의 합인 해밀토니언의 가장 작은 고윳값을 판정하는 문제, 얽힌 증명서가 필요한 X₁X₂+Z₁Z₂, 이력 상태로 보이는 Kitaev 의 QMA 완전성, 2-국소로의 축소와 양자 PCP 추측
  - [Jordan–Wigner 변환](jordan-wigner-transformation.md): 페르미온 모드의 소멸 연산자를 Z 의 끈과 σ⁻ 의 곱으로 적는 대응, 정준 반교환 관계, 이웃 이동 항의 (XX+YY)/2, Majorana 연산자와 Clifford 대수, 횡자기장 Ising 사슬의 풀이
  - [Bravyi–Kitaev 변환](bravyi-kitaev-transformation.md): 큐비트에 길이가 2 의 거듭제곱인 구간의 점유수 합을 저장하는 부호화, 갱신 집합과 홀짝 집합으로 적은 Majorana 연산자, 연산자 무게 O(log N)
  - [Kitaev 사슬](kitaev-chain.md): 이동과 쌍 생성이 있는 페르미온 사슬, 특수점에서 −tΣXⱼXⱼ₊₁ 로의 변환, 사슬 양 끝의 Majorana 영 모드와 두 겹 바닥 상태, |μ| < 2|t| 의 위상 상
- [단열 양자 계산](adiabatic-quantum-computation.md): 쉬운 해밀토니언의 바닥 상태에서 답을 바닥 상태로 갖는 해밀토니언으로 천천히 옮겨 가는 계산 모형, 최소 간격으로 정해지는 실행 시간, 탐색의 √N 스케줄과 회로 모형과의 동치
  - [양자 근사 최적화 알고리즘](quantum-approximate-optimization.md): 비용 위상과 섞기를 p 번 번갈아 적용하고 각도를 고전 최적화로 고르는 회로, 정사각형 절단의 평균 3, 단열 극한, 국소성이 주는 깊이 하한, 3-정규 그래프에서 0.6924 의 비율
- [Grover 알고리즘](grover-algorithm.md): 정답의 진폭 부호를 뒤집고 평균에 대해 반사하는 단계를 되풀이해 구조 없는 탐색을 질의 √N 번으로 푸는 양자 알고리즘, 질의 하한과 진폭 증폭
  - [양자 걸음](quantum-walks.md): 동전 큐비트와 이동으로 정의한 그래프 위의 유니터리 걷기, 직선 위의 t 규모 퍼짐, Szegedy 걸음의 도달 시간, 접착된 나무와 원소 구별의 N^(2/3) 질의
  - [Bell 부등식](bell-inequality.md): 미리 정한 답으로는 이길 확률이 3/4 를 넘지 못하는 CHSH(Clauser–Horne–Shimony–Holt) 놀이를 얽힌 큐비트 쌍으로 cos²(π/8) 에 이기는 전략, Tsirelson 상한 2√2 와 신호 불가능성
    - [XOR 놀이](xor-games.md): 두 답의 곱으로 승패가 정해지는 놀이, 단위벡터 내적으로 양자 상관을 적는 Tsirelson 정리, 반정부호 계획으로 계산되는 양자 값, 얽힘의 이득이 Grothendieck 상수 이하라는 것, 병렬 반복의 곱셈성
  - [양자 순간이동](quantum-teleportation.md): 나눠 가진 얽힌 쌍과 Bell 측정 결과 두 비트로 큐비트 상태를 옮기는 규약, 복제 불가능 정리와 초고밀도 부호화
  - [밀도 행렬](density-matrix.md): 상태를 확률로 섞은 것을 대각합 1 인 양의 준정부호 행렬로 적는 방법, 부분 대각합과 Bloch 공, 정화와 von Neumann 엔트로피
  - [양자 상태 구별](quantum-state-discrimination.md): 주어진 상태 몇 개 가운데 하나를 측정 한 번으로 맞히는 문제, 대각합 거리로 정해지는 Helstrom 한계 cos²(π/8), 오류 없는 구별, Fuchs–van de Graaf 부등식
  - [Uhlmann 정리](uhlmann-theorem.md): 두 밀도 행렬의 충실도가 정화끼리의 겹침의 최댓값이라는 정리, 채널 아래 단조성, Bhattacharyya 계수와 Bures 거리
  - [Holevo 한계](holevo-bound.md): 큐비트 n 개로 보낸 상태에서 측정으로 꺼내는 상호정보량이 Holevo 정보량 χ 이하이고 n 비트 이하라는 정리, 여러 번 보낼 때의 달성 가능성
  - [양자 채널](quantum-channels.md): 밀도 행렬을 밀도 행렬로 보내는 완전 양성 대각합 보존 사상, Kraus 표현과 Choi 정리, Stinespring 확장, 비트 뒤집기와 탈분극 채널
  - [양자 얽힘](quantum-entanglement.md): 큐비트마다의 상태의 곱으로 쓰이지 않는 상태, 진폭 행렬의 특이값으로 얻는 Schmidt 분해와 얽힘 엔트로피, 국소 연산과 고전 통신으로 바꿀 수 있는 상태를 정하는 Nielsen 정리, 부분 전치 판정법
  - [얽힘 증인](entanglement-witness.md): 분리 가능한 상태에서 기댓값이 0 이상이고 어떤 얽힌 상태에서 음수인 관측량, 볼록 집합의 분리로 얻는 존재 정리, 양성 사상 판정법과 속박 얽힘
  - [얽힘 정제](entanglement-distillation.md): 잡음 섞인 얽힌 쌍 여러 개에서 국소 연산과 고전 통신으로 깨끗한 쌍을 뽑는 절차, 충실도 3/4 를 9/10 으로 올리는 반복 규약, 해싱 하한 1−H(p), 부분 전치가 양인 상태의 정제 불가능성
  - [다자간 얽힘](multipartite-entanglement.md): 세 큐비트 이상의 얽힘을 각자의 가역 연산으로 서로 바꿀 수 있는지로 나눈 부류, GHZ(Greenberger–Horne–Zeilinger) 상태와 W 상태, Cayley 초행렬식으로 정한 3 얽힘량, 텐서 계수와 경계 계수
  - [얽힘의 일부일처성](monogamy-of-entanglement.md): 두 큐비트 얽힘을 재는 공존도, 세 쌍의 공존도 사이의 CKW(Coffman–Kundu–Wootters) 부등식과 그 차로 나오는 3 얽힘량
  - [얽힘 형성량](entanglement-of-formation.md): 혼합 상태를 순수 상태로 섞는 방법 가운데 얽힘 엔트로피의 평균이 가장 작은 값, 두 큐비트의 공존도 공식과 얽힘 비용
- [숨은 부분군 문제](hidden-subgroup-problem.md): 부분군의 잉여류마다 일정한 함수에서 부분군을 찾는 문제, 아벨군에서 잉여류 상태의 Fourier 표본추출로 소멸자를 모으는 다항 시간 알고리즘과 이면체군·대칭군의 경우
- [양자 오류정정부호](quantum-error-correction.md): 짝맞춤 측정으로 오류 위치만 읽는 안정자 부호, Shor 부호와 CSS 부호, 양자 Singleton 한계와 문턱 정리
  - [Gottesman–Knill 정리](gottesman-knill.md): H, S, 제어 NOT 게이트만 쓰는 회로의 상태를 진폭 대신 Pauli 생성원 n 개의 안정자 표로 적어 다항 시간에 흉내 내는 방법, ⊕L 완전성, T 게이트와 마법 상태
  - [마법 상태 증류](magic-state-distillation.md): 잡음 섞인 T 상태 15 개에서 오류율 35ε³ 인 상태 하나를 얻는 절차, Clifford 회로에 T 게이트를 더하는 방법
  - [측정 기반 양자 계산](measurement-based-quantum-computation.md): 이웃마다 제어 Z 게이트를 건 클러스터 상태를 각도를 골라 하나씩 측정해 회로를 흉내 내는 계산 모형, 한 비트 순간이동과 부산물, 적응 측정, 정사각형 격자의 보편성
    - [국소 보완](local-complementation.md): 한 정점의 이웃끼리의 간선을 뒤집는 그래프 연산, 그래프 상태에 한 큐비트 Clifford 게이트를 건 것과 같다는 규칙, 국소 Clifford 동치의 Van den Nest–Dehaene–De Moor 정리, Pauli 측정 규칙과 정점 부분 그래프
- [토러스 부호](toric-code.md): 토러스 격자의 변에 큐비트를 두고 꼭짓점과 면의 네 큐비트 검사로 오류의 끝점을 찾는 안정자 부호, 논리 연산자와 H₁(T²; Z/2) 의 대응, 매칭 복호와 문턱, 표면 부호
- [양자 질의 복잡도](quantum-query-complexity.md): 질의 T 번 뒤의 확률이 입력의 2T 차 다항식이라는 다항식 방법, 배타적 논리합의 N/2 와 OR 의 √N, 전함수에서 D(f)=O(Q₂(f)⁴), 적대자 방법

## 정보이론과 무작위성

먼저 읽을 갈래: 대수와 수론의 계산. 시작 문서: [Shannon 엔트로피](entropy.md).

- [Shannon 엔트로피](entropy.md): 부호화 길이의 하한이 되는 불확실성의 척도
- [무손실 부호화 정리](source-coding.md): 압축률의 한계가 엔트로피다
- [채널 부호화 정리](channel-coding.md): 잡음 있는 채널의 용량과 신뢰 전송
  - [KL divergence](kl-divergence.md): KL(Kullback–Leibler) divergence, 두 분포의 부호화 손실과 그 결합 형태
    - [정보 복잡도](information-complexity.md): 대화가 상대의 입력에 대해 드러내는 상호정보량, 좌표마다 더해지는 직합 정리, 서로소 판정의 선형 하한, 압축과 지수적 분리. 복잡도 갈래의 통신 복잡도를 먼저 읽는다
- [Kolmogorov 복잡도](kolmogorov-complexity.md): 문자열 하나를 적는 가장 짧은 프로그램의 길이, 압축 불가능성과 계산 불가능성
  - [Martin-Löf 무작위성](martin-lof-randomness.md): 실효적 영집합을 피하는 수열, Schnorr 정리와 Chaitin 상수
    - [Schnorr 무작위성](schnorr-randomness.md): 덮는 집합의 측도가 계산되는 검정만으로 정한 무작위성, 계산 가능한 martingale 로 정한 무작위성과의 포함, Lebesgue 미분정리가 성립하는 점
      - [Ville 정리](ville-theorem.md): 측도 0 인 집합과 그 위에서 성공하는 martingale 의 동치, 선택 규칙에 대한 집단이 반복 로그 법칙을 어기는 반례
      - [Kurtz 무작위성](kurtz-randomness.md): 측도 0 인 Π⁰₁ 부류만 피하는 무작위성, Schnorr 무작위성과의 포함과 1-일반 수열, 측도와 범주 양쪽으로 큰 집합
    - [van Lambalgen 정리](van-lambalgen-theorem.md): 번갈아 섞은 수열이 무작위인 것과 한쪽이 무작위이고 다른 쪽이 그에 대해 무작위인 것의 동치, 상대 무작위성의 대칭
  - [Solomonoff 귀납](solomonoff-induction.md): 열을 출력하는 모든 프로그램에 길이에 따라 무게를 준 보편 사전분포로 다음 기호를 예측하는 방법, 계산 가능한 측도에 대한 우월성, 오차 제곱 합이 규칙의 복잡도로 묶이는 수렴 정리, 아래에서만 근사되는 계산 불가능성
- [무작위성 추출기](randomness-extractors.md): 최소 엔트로피가 있는 분포에서 짧은 씨로 균등에 가까운 비트를 뽑는다. 잔여 해시 보조정리와 엔트로피 손실의 하한
  - [양자 키 분배](quantum-key-distribution.md): 기저를 무작위로 골라 보낸 큐비트로 비밀 키를 만들고 오류율로 도청을 재는 BB84(Bennett–Brassard 1984) 규약, 키 비율 1−2h(Q) 와 비밀성 증폭. 양자 계산 갈래의 양자 회로를 먼저 읽는다
    - [상호 편향 없는 기저](mutually-unbiased-bases.md): 한 기저의 상태를 다른 기저로 재면 모든 결과가 같은 확률로 나오는 기저들, 상한 d+1 과 소수 차원의 Gauss 합 구성
      - [대칭 정보 완전 측정](sic-povm.md): 겹침이 모두 1/(d+1) 인 순수 상태 d² 개로 만든 결과 d² 개의 측정 하나로 상태를 정하는 방법, 상태 복원 공식, Welch 상한의 등호와 Zauner 추측. Welch 상한(선형대수 개관)을 먼저 읽는다
        - [복소 사영 설계](complex-projective-designs.md): 구면 평균을 유한 개 상태의 평균으로 바꾸는 상태 모임, 틀 퍼텐셜의 하한 N²/D_t, 대칭 정보 완전 측정과 상호 편향 없는 기저가 2-설계라는 것, 2-설계의 정보 완전성과 크기 d² 하한
          - [무작위 벤치마킹](randomized-benchmarking.md): 무작위 Clifford 게이트 열과 그 역원으로 성공 확률을 Ap^m+B 꼴로 줄게 해 게이트의 평균 오류율을 준비와 측정의 오류와 따로 재는 방법, 유니터리 2-설계의 비틀기가 주는 탈분극 채널
      - [엔트로피 불확정성 관계](entropic-uncertainty.md): 두 기저로 잰 결과의 Shannon 엔트로피 합이 최대 겹침 c 로 −2log₂c 이상이라는 Maassen–Uffink 부등식, 상호 편향 없는 기저 d+1 개의 합, 양자 기억이 있을 때의 꼴. Riesz–Thorin 정리(해석학 개관)를 먼저 읽는다
- [Valiant–Vazirani 정리](valiant-vazirani.md): 쌍마다 독립인 일차 해시 제약으로 충족 가능한 논리식을 확률 1/(8n) 이상으로 해가 하나뿐인 논리식으로 바꾸는 무작위 환원, NP = RP 조건과 Toda 정리의 첫 단계
  - [Toda 정리](toda-theorem.md): 다항 계층 전체가 해의 수를 세는 신탁 하나로 다항시간에 판정된다는 정리, 홀짝 부류를 거치는 두 단계 증명
  - [근사 세기](approximate-counting.md): 일차식 해시 제약을 늘려 가며 참인 할당이 남는 마지막 단계로 해의 수를 상수배 안에서 어림하는 절차, NP 신탁으로 #P 함수를 1±ε 배 근사하는 Stockmeyer 정리, 근사 세기와 균등 표본추출의 동치
- [연산자 척도화](operator-scaling.md): 행렬의 조를 양쪽에서 곱해 이중 확률 사상으로 맞추는 Sinkhorn 반복의 행렬 판본, 용량과 줄어드는 부분공간으로 하는 Gurvits 정리, 비가환 계수의 결정적 다항시간 판정
  - [Edmonds 문제](edmonds-problem.md): 일차 행렬이 대입으로 가역이 되는지의 판정, 가환 계수와 비가환 계수, 3×3 반대칭 행렬의 차이, 무작위 판정과 결정적 판정의 간격

## 생성모형

먼저 읽을 갈래: 정보이론과 무작위성. 먼저 읽을 것: [변분 추론](variational-inference.md)(기계학습 개관). 시작 문서: [변분 오토인코더](variational-autoencoder.md).

- [변분 오토인코더](variational-autoencoder.md): ELBO(evidence lower bound)와 재매개화로 잠재변수 모형을 학습한다
- [확산모형](diffusion-models.md): 잡음을 더하는 과정의 역과정으로 표본을 만든다
  - [흐름 정합](flow-matching.md): 확률 경로의 속도장을 회귀로 학습한다

# 연관 문서

## 선수지식

- [증명](proofs.md)

## 더 알아보기

- [계산 가능성](computability.md)
- [동적 계획법](dynamic-programming.md)
- [분할상환 분석](amortized-analysis.md)

#computation #complexity #algorithms #cryptography #overview
