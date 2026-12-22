# 정보이론 개관

# 개요

정보이론(information theory)은 확률분포의 불확실성을 수 하나로 재고, 그 수로 압축과 통신의 한계를 정하는 분야다. 맑음, 흐림, 비, 눈 가운데 하나인 날씨 기록을 매일 보내면 하루 $2$ 비트씩 들지만, 맑은 날이 절반이고 나머지가 각각 $1/6$ 이면 자주 오는 값에 짧은 부호를 주어 평균 비트 수를 줄일 수 있다. 각 값의 확률에서 평균 부호 길이의 하한을 계산하고, 그 하한에 다가가는 부호를 만든다.

처음 읽는 사람은 [Shannon 엔트로피](entropy.md)에서 시작한다.

# 지도

```mermaid
graph TD
  ITO["정보이론 개관"] --> ENT["Shannon 엔트로피"]
  PROB["유한 확률 공간"] --> ENT
  RV["확률변수"] --> KL["KL divergence"]
  ENT --> KL
  ENT --> SC["무손실 부호화 정리"]
  SC --> CC["채널 부호화 정리"]
  SC --> RD["율왜곡 이론"]
  KL --> RD
  ECC["오류정정부호"] --> CC
  FF["유한체"] --> ECC
  ECC --> SP["구 채우기"]
  ECC --> GOL["Golay 부호"]
  GOL --> MAT["Mathieu 군"]
  KL --> LD["대편차 원리"]
  CI["집중부등식"] --> LD
  KL --> SINK["Sinkhorn 알고리즘"]
  OT["최적 수송"] --> SINK
  KL --> VI["변분 추론"] --> VAE["변분 오토인코더"]
```

# 갈래

처음 읽는 사람은 정보량, 부호의 구성, Shannon 의 부호화 정리의 순서로 읽는다. 확률과 통계, 최적화와 학습은 KL divergence 를 읽은 뒤 어느 순서로도 읽는다.

## 정보량

시작 문서: [확률변수](random-variables.md).

- [확률변수](random-variables.md) — 정보량은 확률변수의 함수를 평균한 값이다. 연속 확률변수를 다루는 미분 엔트로피는 [확률밀도](probability-density.md)(확률 개관)를 먼저 읽는다
- [Shannon 엔트로피](entropy.md) — 연속성, 단조성, 가법성을 만족하는 함수는 각 확률 $p$ 의 $-p\log p$ 를 모두 더한 값의 상수배뿐이다
  - [유한형 이동](shifts-of-finite-type.md) — 금지 낱말 목록으로 정한 기호열의 이동. 위상 엔트로피가 전이 행렬의 Perron 고윳값의 로그이고 제한 채널의 용량이다
  - [Rényi 엔트로피](renyi-entropy.md) — 확률을 차수 α 의 거듭제곱 평균으로 평균한 엔트로피, Hartley, Shannon, 충돌, 최소 엔트로피를 잇는 단조 모임, 충돌과 최소 엔트로피의 두 배 관계, Rényi 발산
  - [미분 엔트로피](differential-entropy.md) — 확률밀도에 엔트로피의 식을 옮긴 양. 음수가 될 수 있고, 변수를 $a$ 배 하면 $\log\vert a\vert$ 만큼 바뀌며, 분산이 정해지면 정규분포에서 가장 크다
  - [Hill 수](hill-numbers.md) — 비율의 q 제곱합으로 낸 유효 종 수, 종 수와 Shannon 엔트로피의 지수와 Simpson 지수의 역수를 잇는 차수 q, 차수에 대한 단조성과 Rényi 엔트로피
- [KL divergence](kl-divergence.md) — 두 분포의 차이와 두 변수가 공유하는 정보. 비음수성에서 정보이론의 부등식들이 나온다
  - [데이터 처리 부등식](data-processing-inequality.md) — Markov 연쇄로 가공한 자료는 원천에 대한 상호정보량이 늘지 않는다는 부등식, 등호 조건과 충분통계량, 상대 엔트로피 판본
  - [상호정보량 추정](mutual-information-estimation.md) — 표본만으로 상호정보량을 재려면 밀도 대신 밀도의 비를 맞춘다. 변분 표현이 하한을 준다
  - [Kolmogorov–Sinai 엔트로피](kolmogorov-sinai-entropy.md) — 측도보존변환이 걸음마다 만드는 정보량. 정상 정보원의 엔트로피율이 이 값이다
  - [Chernoff–Stein 보조정리](chernoff-stein-lemma.md) — 한쪽 오류를 묶을 때 다른 쪽 오류가 줄어드는 지수가 KL divergence 라는 정리, 지수의 비대칭, Hoeffding 의 두 오류 지수와 Chernoff 정보량
  - [양자 상대 엔트로피](quantum-relative-entropy.md) — KL divergence 를 밀도 행렬 둘로 넓힌 양. 채널을 거치면 줄어드는 단조성에서 강한 부가성이 나오고, 사본 n 개를 가를 때 오류 확률의 지수가 된다. 밀도 행렬은 계산 개관의 양자 계산 갈래에 있다
  - [양자 Chernoff 한계](quantum-chernoff-bound.md) — 사본 n 개로 두 상태를 가를 때 오류 확률의 지수. 가환이면 Chernoff 정보량이다

## 부호의 구성

먼저 읽을 갈래: 정보량. 먼저 읽을 것: [Hadamard 행렬](hadamard-matrices.md)(조합론 개관), [선형계획법](linear-programming.md)(최적화 개관), [부울 함수의 Fourier 해석](boolean-fourier.md)(조합론 개관), [Krawtchouk 다항식](krawtchouk-polynomials.md)(조합론 개관). 시작 문서: [오류정정부호](error-correcting-codes.md).

- [오류정정부호](error-correcting-codes.md) — 유한체 위의 선형부호. 최소거리가 검출과 정정의 능력을 정한다
  - [Golay 부호](golay-codes.md) — Hamming 부호족 밖의 완전 부호. 확장판이 자기쌍대이고 Steiner 계 $S(5,8,24)$ 를 준다
    - [완전 부호](perfect-codes.md) — 반지름 e 의 공들이 공간을 빈틈없이 나누는 부호. Lloyd 다항식의 정수 근 조건으로 길이 90 의 두 오류 정정 부호가 탈락하고, 자명하지 않은 것은 Hamming 매개변수와 두 Golay 부호뿐이다
  - [Reed–Muller 부호](reed-muller-codes.md) — 차수가 낮은 이진 다항식의 값을 모은 부호. 최소거리 2^(m−r), Plotkin 구성, 일차 부호와 Hadamard 행렬, 다수결 복호
  - [Mathieu 군](mathieu-groups.md) — Golay 부호의 자기동형군이 5 중 추이 산재 단순군이다
  - [구 채우기](sphere-packing.md) — 부호를 격자로 올리면 채우기 밀도 문제가 된다
- [MacWilliams 항등식](macwilliams-identity.md) — 선형부호의 무게 열거다항식에 x + y, x − y 를 넣어 쌍대 부호의 무게 분포를 얻는 공식. Poisson 합 증명, q 진 판본, 자기쌍대 부호와 Gleason 정리
  - [자기쌍대 부호](self-dual-codes.md) — 쌍대 부호가 자신과 같은 선형부호. 무게 열거다항식이 두 다항식의 다항식이라는 Gleason 정리, Molien 급수, Golay 부호의 무게 분포와 극값 부호의 최소 거리 상한
  - [Delsarte 선형계획 상한](delsarte-lp-bound.md) — 부호어 쌍의 거리 분포에 Krawtchouk 다항식으로 적은 일차 부등식을 걸어 부호 크기를 선형계획의 최댓값으로 누른다. 쌍대 다항식 판정과 McEliece–Rodemich–Rumsey–Welch 점근 상한
- [Reed–Solomon 부호](reed-solomon-codes.md) — 다항식의 평가값으로 만든 MDS 부호. 신드롬의 점화식과 Berlekamp–Massey 복호, 목록 복호
  - [BCH 부호](bch-codes.md) — Reed–Solomon 부호의 성분을 부분체로 제한한 순환 부호. 켤레 근으로 패리티가 줄고 최소거리는 설계 거리 이상

## Shannon 의 부호화 정리

먼저 읽을 갈래: 부호의 구성. 먼저 읽을 것: [Voronoi 도형](voronoi-diagrams.md), [탐욕 알고리즘](greedy-algorithms.md)(계산 개관), [기하분포](geometric-distribution.md)(확률 개관). 시작 문서: [무손실 부호화 정리](source-coding.md).

- [무손실 부호화 정리](source-coding.md) — 평균 부호 길이의 하한이 엔트로피이고 그 하한에 임의로 가까이 갈 수 있다
  - [Huffman 부호](huffman-coding.md) — 확률이 가장 작은 두 기호를 합치기를 되풀이해 평균 길이가 최소인 접두부호를 만든다. 교환 논증에 의한 최적성과 정준 부호
  - [산술 부호화](arithmetic-coding.md) — 기호열을 확률만큼의 부분구간으로 보내고 그 안의 이진 소수를 부호어로 낸다. 손해는 기호열 전체에서 2 비트 미만이다
  - [Lempel–Ziv 압축](lempel-ziv.md) — 앞에 나온 조각을 가리키는 참조로 기호열을 줄이는 보편 부호, LZ78 의 부호 길이가 엔트로피율에 수렴한다
  - [Golomb 부호](golomb-coding.md) — 몫을 단항으로, 나머지를 잘린 이진으로 적어 음이 아닌 정수를 표 없이 부호화한다. 기하분포에서 최적이고 매개변수는 중앙값 근처, 2 의 거듭제곱인 Rice 부호
- [채널 부호화 정리](channel-coding.md) — 부호율이 채널 용량보다 작으면 오류 확률을 0 으로 보내는 부호가 있고, 크면 어떤 부호로도 보낼 수 없다
  - [Polar 부호](polar-codes.md) — 채널을 섞어 거의 완벽한 채널과 쓸모없는 채널로 갈라지게 하는 Kronecker 곱 부호. 소거 채널의 점화식, 양극화 정리, 연속 소거 복호로 용량 달성
- [율왜곡 이론](rate-distortion-theory.md) — 평균 왜곡을 $D$ 이하로 두었을 때 부호율의 하한이 상호정보량의 제약 최소다
  - [양자화](quantization.md) — 유한 개의 대표값으로 값을 보낸다. 최적 배치의 두 조건이 Lloyd 반복을 준다
    - [중심 Voronoi 분할](centroidal-voronoi-tessellations.md) — 생성점마다 자기 구역의 무게중심에 놓인 배치, 에너지의 임계점과 동치라는 사실, 최소가 아닌 분할, Lloyd 반복의 단조 감소와 1 차원 수렴, 생성점 밀도와 2 차원의 정육각형 구역

## 확률과 통계

먼저 읽을 갈래: 정보량. 시작 문서: [대편차 원리](large-deviations.md).

- [대편차 원리](large-deviations.md) — 표본평균이 기댓값에서 벗어날 확률의 지수 감소율이 KL divergence 다
- [지수족](exponential-families.md) — 로그분배함수의 Legendre 변환이 KL divergence 를 준다
- [Kelly 기준](kelly-criterion.md) — 되풀이하는 내기에서 로그 성장률을 최대로 하는 비례 내기. 성장률이 엔트로피와 KL divergence 로 적히고 곁정보가 상호정보량만큼 늘린다
  - [보편 포트폴리오](universal-portfolio.md) — 모든 고정 비율 포트폴리오의 결과를 평균하는 전략. 분포를 모르고도 사후 최선과 같은 성장률을 얻고 후회가 log n 규모다
- [Bretagnolle–Huber 부등식](bretagnolle-huber-inequality.md) — 두 분포를 가르는 판정의 두 오류 합이 KL divergence 의 지수함수의 절반 이상이라는 부등식. 전변동거리의 상한 √(1 − e^(−KL)), Pinsker 부등식과 견주기, 슬롯머신의 후회 하한

## 최적화와 학습

먼저 읽을 갈래: Shannon 의 부호화 정리. 시작 문서: [Sinkhorn 알고리즘](sinkhorn.md).

- [Sinkhorn 알고리즘](sinkhorn.md) — 최적 수송 문제에 엔트로피 항을 더하면 행렬 스케일링 반복으로 풀린다
- [변분 오토인코더](variational-autoencoder.md) — 사후분포 근사의 손실에 KL divergence 항이 들어간다
- [정보 병목](information-bottleneck.md) — 입력의 압축 가운데 목표에 대한 정보를 가장 많이 남기는 것을 찾는다. 율왜곡 문제에서 왜곡이 예측 손실로 정해진 꼴이다
- [Lovász 세타 함수](lovasz-theta.md) — 그래프의 Shannon 용량을 반정부호 계획법으로 위에서 잡는다

# 연관 문서

## 선수지식

- [집합](sets.md)

## 더 알아보기

- [Shannon 엔트로피](entropy.md)

#information_theory #probability #computation #overview
