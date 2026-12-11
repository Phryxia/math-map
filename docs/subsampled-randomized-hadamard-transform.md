# 부분표본 무작위 Hadamard 변환

# 개요

**부분표본 무작위 Hadamard 변환(subsampled randomized Hadamard transform, SRHT)** 은 벡터의 성분 부호를 무작위로 바꾸고 [Walsh–Hadamard 변환](walsh-hadamard-transform.md)으로 섞은 뒤 성분 몇 개를 똑같은 확률로 골라 차원을 줄이는 선형사상이다. 행을 똑같은 확률로 골라 최소제곱 문제를 줄이면, 한 행에만 몰린 정보가 있을 때 그 행을 놓친다. 먼저 섞으면 몰린 정보가 모든 성분에 고르게 퍼지므로, 그다음에는 똑같은 확률로 골라도 놓치는 것이 없다.

# 직관

$y=e_1=(1,0,0,0)$ 에서 성분 하나를 똑같은 확률로 골라 길이를 짐작한다. 고른 성분에 $\sqrt4=2$ 를 곱하면 길이 제곱의 기댓값이 $\Vert y\Vert^2=1$ 이 되지만, 실제 값은 확률 $1/4$ 로 $4$, 확률 $3/4$ 로 $0$ 이다. 한 성분에 몰린 벡터는 고르기만으로 길이를 알 수 없다.

Walsh–Hadamard 변환의 행렬 $H_4$ 를 $2$ 로 나누면 직교행렬이다. $\frac12H_4e_1=\frac12(1,1,1,1)$ 은 길이가 그대로 $1$ 이고 성분이 고르게 퍼졌다. 이 벡터에서 어느 성분을 골라 $2$ 를 곱해도 값이 $\pm 1$ 이라 길이 제곱이 정확히 $1$ 이다.

$H_4$ 의 열도 성분이 고른 벡터이므로, $y=\frac12(1,1,1,1)$ 처럼 $H_4$ 의 열과 평행한 벡터는 $\frac12H_4$ 가 $e_1$ 하나에 몰아 버린다. 성분 부호를 무작위로 먼저 바꾸면 어느 고정된 벡터도 높은 확률로 $H_4$ 의 열과 평행하지 않게 된다. 그래서 부호 바꾸기, 섞기, 고르기의 순서로 한다.

# 정의

$n=2^q$ 이고 $1\le m\le n$ 이다. $D$ 는 대각 성분이 독립으로 $\pm 1$ 을 확률 $1/2$ 씩 갖는 $n\times n$ 대각행렬이다. $H=H_n/\sqrt n$ 은 정규화한 Walsh–Hadamard 행렬이다. $P$ 는 $\lbrace 1,\dots,n\rbrace$ 에서 똑같은 확률로 고른 행 $m$ 개를 단위행렬에서 뽑은 $m\times n$ 행렬이다. 다음 $m\times n$ 행렬을 부분표본 무작위 Hadamard 변환이라 한다[^1].

$$
S=\sqrt{\frac nm}\thinspace PHD
$$

직관 절의 둘째 문단은 $n=4$, $m=1$, $D=I$ 이고 $P$ 가 행 하나를 고른 경우다. $\sqrt{n/m}$ 은 $\mathbb E\thinspace S^{\mathsf T}S=I$ 가 되게 하는 배율이다.

$HDy$ 는 고속 Walsh–Hadamard 변환으로 $O(n\log n)$ 에 계산된다. 고를 성분 $m$ 개만 필요하면 $O(n\log m)$ 으로 줄일 수 있다[^2]. $n\times d$ 행렬 $A$ 의 열마다 이 계산을 하면 $SA$ 를 $O(nd\log n)$ 에 얻는다.

# 성질

## 레버리지 점수의 평탄화

$U$ 가 열이 정규직교인 $n\times d$ 행렬이면, 확률 $1-\delta$ 이상으로 $HDU$ 의 모든 행이 다음을 만족한다[^1].

$$
\Vert e_i^{\mathsf T}HDU\Vert^2\le\frac1n\Bigl(\sqrt d+\sqrt{8\log(n/\delta)}\Bigr)^2
$$

$HD$ 는 직교행렬이므로 $HDU$ 의 열공간은 $HDA$ 의 열공간이고, 위 값은 $HDA$ 의 각 행의 [레버리지 점수](leverage-score-sampling.md)다. 레버리지 합이 $d$ 이므로 평균은 $d/n$ 이고, 위 상한은 그 평균의 로그배 안이다. 곧 결맞음 $\mu$ 가 $O(1+\log(n/\delta)/d)$ 이다.

증명의 요지. 고정된 $i$ 에서 $e_i^{\mathsf T}HDU$ 는 $D$ 의 대각 성분 $n$ 개에 대한 함수이고, 각 성분이 이 벡터의 길이에 주는 영향이 $1/\sqrt n$ 배로 작다. 그래서 길이가 평균 $\sqrt{d/n}$ 근처에 집중한다. $n$ 개의 행에 합집합 상한을 쓰면 $\log(n/\delta)$ 이 나온다.

## 부분공간 매장

$m\ge C\bigl(\sqrt d+\sqrt{\log(n/\delta)}\bigr)^2\log(d/\delta)/\varepsilon^2$ 이면 $S$ 는 확률 $1-2\delta$ 이상으로 $U$ 의 열공간의 $\varepsilon$ [부분공간 매장](subspace-embeddings.md)이다. $C$ 는 절대상수다[^1].

증명의 요지. 평탄화 뒤에는 모든 행의 레버리지가 거의 같으므로, 똑같은 확률로 고르는 것이 레버리지 점수 표본추출과 상수배 안에서 같다. 레버리지 점수 표본추출의 [행렬 Chernoff 부등식](matrix-chernoff-inequality.md) 논증에서 항의 상한 $d/m$ 이 평탄화 상한의 $n$ 배를 $m$ 으로 나눈 값으로 바뀐다.

## 다른 스케치와의 비교

$n\times d$ 행렬을 $m$ 행으로 줄이는 비용과 필요한 $m$ 은 다음과 같다. $\log$ 인수와 $\delta$ 는 뺀 크기다.

| 스케치 | 줄이는 비용 | 필요한 행의 수 |
| --- | --- | --- |
| Gauss 스케치 | $mnd$ | $d/\varepsilon^2$ |
| 부분표본 무작위 Hadamard 변환 | $nd\log n$ | $d\log d/\varepsilon^2$ |
| CountSketch | $A$ 의 $0$ 이 아닌 성분 수 | $d^2/\varepsilon^2$ |

# 활용

- 큰 최소제곱 문제. Blendenpik 은 부분표본 무작위 Hadamard 변환과 비슷한 무작위 변환으로 $SA$ 를 만들고, 그 QR 분해의 $R$ 로 전처리한 [LSQR](lsqr.md)로 $A$ 의 최소제곱 문제를 푼다[^3].
- [무작위 특이값 분해](randomized-svd.md)의 시험 행렬. Gauss 행렬 $\Omega$ 대신 $S^{\mathsf T}$ 를 쓰면 $A\Omega$ 를 $O(mn\log\ell)$ 에 계산한다[^2].
- 빠른 Johnson–Lindenstrauss 변환. 점 유한 개의 거리를 지키는 [Johnson–Lindenstrauss 보조정리](johnson-lindenstrauss-lemma.md)의 사상을 Gauss 행렬 대신 이 꼴로 만들면 점 하나를 옮기는 비용이 $O(n\log n)$ 이다.

[^1]: J. A. Tropp, "Improved analysis of the subsampled randomized Hadamard transform", *Advances in Adaptive Data Analysis* 3 (2011), 115–126.
[^2]: N. Halko, P.-G. Martinsson and J. A. Tropp, "Finding structure with randomness: probabilistic algorithms for constructing approximate matrix decompositions", *SIAM Review* 53 (2011), 217–288.
[^3]: H. Avron, P. Maymounkov and S. Toledo, "Blendenpik: supercharging LAPACK's least-squares solver", *SIAM Journal on Scientific Computing* 32 (2010), 1217–1236.

# 연관 문서

## 선수지식

- [레버리지 점수 표본추출](leverage-score-sampling.md)
- [Walsh–Hadamard 변환](walsh-hadamard-transform.md)

## 더 알아보기

아직 연결한 문서가 없다.

#linear_algebra #algorithms #probability
