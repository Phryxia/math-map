# 신호처리 개관

# 개요

신호처리(signal processing)는 일정한 간격으로 잰 수의 열을 계산으로 바꾸어 원하는 성분만 남기는 방법을 다루는 분야다. 녹음한 소리는 1초에 수만 번 잰 공기 압력의 수열이고, 거기 섞인 일정한 높이의 웅웅거림은 수열 안에서 같은 주기로 되풀이되는 성분이다. 수열을 주기별 성분으로 나누어 보고, 웅웅거림의 주기에서만 출력이 $0$ 이 되는 계산을 설계하면 이 성분이 지워진다. 아래 그림은 천천히 오르내리는 성분, 한 칸마다 부호가 바뀌는 웅웅거림, 그 둘을 더한 수열이다.

![왼쪽은 24 칸에 걸쳐 한 번 오르내리는 막대들, 가운데는 1/2 과 -1/2 을 번갈아 오가는 막대들, 오른쪽은 두 막대 높이를 더한 막대들](figures/signal-processing-overview-hum.svg)

처음 읽는 사람은 [z 변환](z-transform.md)에서 시작한다.

# 지도

```mermaid
graph TD
  SPO["신호처리 개관"] --> ZT["z 변환"]
  GF["생성함수"] --> ZT
  PS["멱급수"] --> ZT
  ZT --> FIR["FIR 필터"]
  FIR --> IIR["IIR 필터"]
  IIR --> BW["Butterworth 필터"]
  FIR --> WF["Wiener 필터"]
  WF --> LMS["LMS 알고리즘"]
  FS["Fourier 급수"] --> FT["Fourier 변환"]
  FT --> ST["표본화 정리"]
  PSF["Poisson 합 공식"] --> ST
  DFT["이산 Fourier 변환"] --> FFT["고속 Fourier 변환"]
  DFT --> SE["스펙트럼 추정"]
  WF --> SE
  SE --> STFT["단시간 Fourier 변환"]
  ST --> MR["다중률 신호처리"]
  FIR --> MR
  MR --> WT["웨이블릿 변환"]
  MR --> MDCT["수정 이산 코사인 변환"]
  STFT --> MDCT
```

# 갈래

처음 읽는 사람은 z 변환과 필터, 주파수와 표본화의 순서로 읽는다. 스펙트럼 추정과 다중률 신호처리는 두 갈래를 모두 읽은 뒤에 온다. 필터의 주파수 응답은 둘째 갈래의 Fourier 변환을 수열에 대해 계산한 것이다.

## z 변환과 필터

먼저 읽을 것: [생성함수](generating-functions.md)(조합론 개관), [멱급수](power-series.md)(해석학 개관), [공분산](covariance.md)(확률론 개관), [확률적 경사하강법](stochastic-gradient-descent.md)(최적화 개관), [Laplace 변환](laplace-transform.md), [Chebyshev 다항식](chebyshev-polynomials.md)(해석학 개관). 시작 문서: [z 변환](z-transform.md).

- [z 변환](z-transform.md) — 수열을 $z^{-1}$ 의 급수로 바꾸어 선형 시불변 시스템의 합성곱을 곱으로 만든다
  - [켑스트럼](cepstrum.md) — 주파수 응답 크기의 로그를 역변환해 합성곱을 덧셈으로 바꾸고, 메아리의 지연을 봉우리로 읽는다
- [FIR 필터](fir-filters.md) — 최근 입력 유한 개의 가중합. 항상 안정이고 대칭 계수이면 선형 위상이다
  - [정합 필터](matched-filter.md) — 뒤집은 파형을 가중치로 써서 잡음 속 파형의 위치에서 신호 대 잡음비를 가장 크게 한다
  - [Parks–McClellan 알고리즘](parks-mcclellan-algorithm.md) — 통과대역과 저지대역의 최대 오차가 가장 작은 대칭 FIR 필터를, 오차가 번갈아 같은 크기가 되는 주파수들을 바꿔 가며 찾는다
  - [Savitzky–Golay 필터](savitzky-golay-filter.md) — 창 안의 점에 낮은 차수 다항식을 최소제곱으로 맞춰 가운데 값을 쓰는 매끄럽게 하는 필터. 고정된 합성곱 계수, 다항식의 보존, 이동평균보다 평평한 저주파 응답. 선형회귀(통계 개관)를 먼저 읽는다
- [IIR 필터](iir-filters.md) — 앞선 출력을 되먹이는 점화식. 전달함수가 유리함수이고 극이 단위원 안에 있어야 안정이다
  - [Butterworth 필터](butterworth-filter.md) — 통과대역에서 크기 응답이 가장 평탄한 저역통과 원형. 쌍일차 변환으로 IIR 필터가 된다
  - [Kalman 필터](kalman-filter.md) — 측정 잡음이 있는 상태를 차례로 추정하는 재귀 필터. 무작위 보행 모형의 정상 상태에서 지수평활과 같은 1차 IIR 필터가 된다
- [Wiener 필터](wiener-filter.md) — 신호와 잡음의 공분산으로 평균제곱오차를 최소로 하는 계수를 정한다. 계수는 Toeplitz 연립방정식의 해다
  - [Levinson–Durbin 알고리즘](levinson-durbin-algorithm.md) — 선형 예측의 Toeplitz 연립방정식을 차수를 하나씩 올리며 $O(p^2)$ 번의 연산으로 푼다
  - [격자 필터](lattice-filter.md) — 반사계수만으로 전방·후방 예측오차를 한 단씩 계산하고, 반사계수의 크기로 안정성을 판정한다
- [LMS 알고리즘](lms-algorithm.md) — 오차 하나로 기울기를 추정해 계수를 시점마다 고치고, 평균으로 Wiener 해에 수렴한다

## 주파수와 표본화

먼저 읽을 갈래: z 변환과 필터. 먼저 읽을 것: [Hilbert 공간](hilbert-spaces.md)(함수해석 개관), [Fourier 급수](fourier-series.md), [Poisson 합 공식](poisson-summation.md)(해석학 개관), [Rayleigh 몫](rayleigh-quotient.md)(선형대수 개관), [Bessel 함수](bessel-functions.md)(해석학 개관), [4점 세분](four-point-subdivision.md)(해석학 개관). 시작 문서: [이산 Fourier 변환](fourier.md).

- [이산 Fourier 변환](fourier.md) — 길이 $N$ 인 수열을 $N$ 개의 주기 성분으로 나누는 선형사상
- [고속 Fourier 변환](fft.md) — 길이를 반씩 나누어 이산 Fourier 변환을 $O(N\log N)$ 번의 연산으로 계산하는 알고리즘
  - [chirp z 변환](chirp-z-transform.md) — z 변환을 나선 위의 고른 점들에서 구하는 계산. 곱 nk 를 제곱으로 바꿔 합성곱 하나로 만들고 고속 Fourier 변환으로 푼다. 스펙트럼의 일부를 촘촘히 보거나 소수 길이 변환에 쓴다
  - [Goertzel 알고리즘](goertzel-algorithm.md) — 이산 Fourier 변환의 계수 하나를 실수 계수 2차 점화식으로 계산한다
  - [이산 코사인 변환](discrete-cosine-transform.md) — 수열 끝에 거울에 비친 모양을 이어 코사인으로 전개한다. 매끄러운 수열의 계수가 빨리 줄어 압축에 쓴다
  - [해석 신호](analytic-signal.md) — 음의 주파수를 지운 복소수 신호. 절댓값이 진폭의 포락선이다
- [창함수](window-functions.md) — 측정값의 양 끝을 0 쪽으로 줄이는 가중치. 먼 주파수로 퍼지는 누설을 줄이는 대신 주엽이 넓어진다
- [Dolph–Chebyshev 창](dolph-chebyshev-window.md) — 곁엽이 모두 같은 높이인 창. 정해 둔 먼 주파수 범위에서 누설의 최댓값을 가장 작게 하며 계수는 Chebyshev 다항식에서 나온다
- [Slepian 수열](slepian-sequences.md) — 길이가 정해진 수열 가운데 스펙트럼의 세기가 주어진 주파수 범위에 가장 많이 모이는 수열. 집중 행렬의 고유벡터다
  - [Kaiser 창](kaiser-window.md) — 계수를 0 차 변형 Bessel 함수로 적고 매개변수 β 하나로 주엽의 폭과 곁엽의 높이를 조절하는 창. Slepian 수열에 가깝다
- [Fourier 변환](fourier-transform.md) — 실직선 위의 함수를 주파수의 함수로 바꾸는 적분 변환
- [표본화 정리](sampling-theorem.md) — 주파수가 $B$ 이하인 신호는 간격 $1/(2B)$ 의 표본으로 완전히 복원된다
- [스펙트럼 추정](spectral-estimation.md) — 구간별 주기도를 평균해 전력 스펙트럼 밀도를 추정한다. 구간 수가 분산을, 구간 길이가 주파수 분해능을 정한다
- [단시간 Fourier 변환](short-time-fourier-transform.md) — 신호를 조각으로 잘라 조각마다 이산 Fourier 변환을 계산하고, 겹쳐 더하기로 신호를 복원한다
- [다중률 신호처리](multirate-signal-processing.md) — 다운샘플링과 업샘플링, 다위상 분해, 완전 재구성 두 채널 필터 뱅크
  - [반대역 필터](half-band-filter.md) — 가운데를 빼고 짝수 번째 계수가 0 인 대칭 FIR 필터. 응답이 π/2 에 대해 점대칭이고 2 배 표본화율 변환의 곱셈을 절반으로 줄인다
  - [수정 이산 코사인 변환](modified-discrete-cosine-transform.md) — 반씩 겹친 조각마다 계수를 절반만 남기고, 이웃 조각의 되접힘이 서로 지워져 신호가 복원된다
- [웨이블릿 변환](wavelet-transform.md) — 필터 뱅크를 저역 쪽에 되풀이해 신호를 위치와 폭이 다른 파형으로 나누고, $O(N)$ 번의 연산으로 계산한다
- [리프팅 구성](lifting-scheme.md) — 짝수 번째 값으로 홀수 번째 값을 예측하고 그 어긋남으로 짝수 번째 값을 고쳐 웨이블릿 변환을 계산한다. 단계마다 역변환이 있어 정수가 정수로 돌아온다
  - [쌍직교 웨이블릿](biorthogonal-wavelets.md) — 계수를 재는 필터와 신호를 짓는 필터를 서로 짝으로 따로 둔 웨이블릿. 정규직교 웨이블릿과 달리 대칭이고 연속인 파형을 쓸 수 있다
  - [웨이블릿 패킷](wavelet-packets.md) — 고역 출력까지 되풀이해 쪼갠 완전 이진 나무, 마디를 골라 만드는 패킷 기저와 가산 비용으로 고르는 최선 기저

# 연관 문서

## 선수지식

- [집합](sets.md)

## 더 알아보기

- [z 변환](z-transform.md)

#signal_processing #overview
