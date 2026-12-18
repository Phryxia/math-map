# 스케치 전처리

# 개요

**스케치 전처리(sketch-and-precondition)** 는 행이 아주 많은 최소제곱 문제에서, 행을 크게 줄인 무작위 스케치의 QR 분해(QR decomposition)로 전처리 행렬을 만들어 반복법이 몇십 번 안에 수렴하게 하는 방법이다. 측정 천만 개로 미지수 백 개를 맞추는 문제에서 계획행렬의 열이 거의 평행하면, [LSQR](lsqr.md) 같은 반복법은 수천 번을 돌아야 한다. 행을 줄인 작은 행렬은 원래 행렬과 같은 방향으로 찌그러져 있으므로, 작은 행렬에서 찌그러짐을 재어 원래 문제에서 그만큼 펴 주면 반복 횟수가 행렬의 모양과 상관없이 작은 상수가 된다.

# 직관

다음 $4\times 2$ 행렬 $A$ 로 $\min_x\Vert Ax-b\Vert$ 를 푼다. 둘째 열이 첫째 열과 거의 같아 특이값이 $2.836$ 과 $0.0158$ 이고, 그 비인 조건수가 $180$ 이다.

$$
A=\begin{pmatrix}1&1\cr 1&1.01\cr 1&0.99\cr 1&1.02\end{pmatrix}
$$

LSQR 의 오차는 반복마다 $(\kappa-1)/(\kappa+1)$ 배 정도로 줄어든다. $\kappa=180$ 이면 이 값이 $0.989$ 여서 오차를 $10^{-6}$ 배로 줄이는 데 반복이 $1242$ 번쯤 든다.

행 넷을 무작위 부호로 섞어 셋으로 줄인 행렬 $S$ 를 곱하면 $SA$ 는 $3\times 2$ 행렬이다. $SA$ 를 QR 분해한 상삼각 행렬 $R$ 은 $SA$ 의 찌그러짐, 곧 열이 거의 평행한 정도를 담고 있다. 변수를 $x=R^{-1}y$ 로 바꾸면 행렬이 $AR^{-1}$ 로 바뀌고 조건수가 $2.44$ 로 준다. 반복마다 오차가 $0.418$ 배가 되어 같은 정밀도에 반복 $16$ 번이면 된다.

# 정의

$A$ 를 계수 $d$ 인 $n\times d$ 행렬, $n\gg d$ 라 한다. $S$ 를 $m\times n$ 무작위 행렬로 두고 다음 세 단계를 **스케치 전처리** 라 한다.

1. 스케치 $SA$ 를 계산하고 [행렬 분해](matrix-factorizations.md)의 QR 분해 $SA=QR$ 을 한다. $R$ 은 $d\times d$ 상삼각 행렬이다.
2. $\min_y\Vert AR^{-1}y-b\Vert$ 를 LSQR 로 푼다. $AR^{-1}$ 을 만들지 않고, 반복마다 $R$ 의 삼각 풀이를 하고 $A$ 를 벡터에 곱한다.
3. $x=R^{-1}y$ 로 되돌린다.

직관 절에서 $S$ 의 세 행은 $(1,-1,1,0)$, $(0,1,1,-1)$, $(1,0,-1,1)$ 이다. $S$ 로는 [부분공간 매장](subspace-embeddings.md)의 Gauss 스케치, CountSketch, [부분표본 무작위 Hadamard 변환](subsampled-randomized-hadamard-transform.md)을 쓴다.

# 성질

## 전처리한 행렬의 조건수

$S$ 가 $A$ 의 열공간의 $\varepsilon$ 부분공간 매장이면 $AR^{-1}$ 의 특이값이 모두 다음 구간에 있다.

$$
\Bigl\lbrack\frac1{\sqrt{1+\varepsilon}},\thinspace\frac1{\sqrt{1-\varepsilon}}\Bigr\rbrack
$$

증명은 아무 $y$ 에서 $\Vert SAR^{-1}y\Vert=\Vert Qy\Vert=\Vert y\Vert$ 라는 데서 시작한다. $AR^{-1}y$ 는 $A$ 의 열공간에 있으므로 매장 조건에서 다음 부등식이 나온다.

$$
(1-\varepsilon)\Vert AR^{-1}y\Vert^2\le\Vert y\Vert^2\le(1+\varepsilon)\Vert AR^{-1}y\Vert^2
$$

그래서 $AR^{-1}$ 의 조건수가 $\sqrt{(1+\varepsilon)/(1-\varepsilon)}$ 이하이고, $\varepsilon=1/2$ 이면 $\sqrt3$ 이하다. 이 상한에는 $A$ 의 조건수가 들어 있지 않다.

## 반복 횟수와 비용

조건수가 $\sqrt3$ 이하이면 LSQR 의 오차가 반복마다 $(\sqrt3-1)/(\sqrt3+1)\approx 0.27$ 배 이하로 줄어, 정밀도 $\delta$ 에 반복 $O(\log(1/\delta))$ 번이면 된다. 반복 한 번은 $A$ 와 $A^{\mathsf T}$ 의 곱과 $R$ 의 삼각 풀이 두 번이다. $S$ 를 부분표본 무작위 Hadamard 변환으로 두면 스케치에 $O(nd\log n)$, QR 분해에 $O(md^2)$, 반복에 $O(nd\log(1/\delta))$ 가 들어, 직접 QR 분해의 $O(nd^2)$ 보다 $d$ 가 클 때 빠르다.

## 스케치하고 풀기와 비교

부분공간 매장 문서의 스케치하고 풀기는 작은 문제 $\min_x\Vert SAx-Sb\Vert$ 의 해를 그대로 쓰므로, 잔차가 최적의 $(1+\varepsilon)$ 배 정도이고 $\varepsilon$ 을 줄이려면 $m$ 이 $1/\varepsilon^2$ 에 비례해 커진다. 스케치 전처리는 스케치로 방향만 재고 원래 문제를 반복해서 풀므로, $m$ 을 $d$ 의 상수배로 고정하고도 원하는 정밀도까지 간다.

# 활용

- Blendenpik. 무작위 부호와 이산 코사인 변환 같은 빠른 변환으로 행을 섞은 뒤 행을 고르게 뽑아 스케치를 만들고, 그 $R$ 로 전처리한 LSQR 로 조밀한 최소제곱 문제를 LAPACK(Linear Algebra Package) 의 직접 풀이보다 빠르게 푼다[^1].
- LSRN. Gauss 스케치를 쓰고 $SA$ 의 특이값 분해로 전처리 행렬을 만든다. 스케치가 $A$ 를 곱하는 연산만 쓰므로 $A$ 가 희소하거나 여러 기계에 나뉘어 있어도 같은 방법으로 돈다[^2].
- [전처리](preconditioning.md) 일반. 전처리 행렬을 문제의 구조가 아니라 무작위 스케치에서 얻는 방법이고, 정확도는 부분공간 매장의 $\varepsilon$ 만으로 정해진다.
- [선형회귀](linear-regression.md). 관측이 아주 많은 회귀 문제의 정확한 최소제곱 해를 정규방정식 없이 얻는다.

[^1]: H. Avron, P. Maymounkov and S. Toledo, "Blendenpik: supercharging LAPACK's least-squares solver", *SIAM Journal on Scientific Computing* 32 (2010), 1217–1236.

[^2]: X. Meng, M. A. Saunders and M. W. Mahoney, "LSRN: a parallel iterative solver for strongly over- or underdetermined systems", *SIAM Journal on Scientific Computing* 36 (2014), C95–C118.

# 연관 문서

## 선수지식

- [부분공간 매장](subspace-embeddings.md)
- [LSQR](lsqr.md)

## 더 알아보기

아직 연결한 문서가 없다.

#linear_algebra #algorithms #probability #statistics
