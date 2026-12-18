# 부분공간 매장

# 개요

**부분공간 매장(subspace embedding)** 은 높은 차원의 벡터를 낮은 차원으로 보내는 선형사상 가운데, 정해진 부분공간 안의 모든 벡터의 길이를 거의 그대로 두는 것이다. 행이 천만 개, 열이 백 개인 최소제곱 문제를 QR 분해로 풀면 곱셈이 $10^{11}$ 번쯤 든다. 행을 섞어 몇천 개로 줄인 문제를 대신 풀려면, 줄인 문제의 잔차 길이가 모든 후보 해에서 원래 잔차 길이와 거의 같아야 한다.

후보 해의 잔차는 모두 열 백한 개가 펼치는 부분공간에 있으므로, 그 부분공간의 부분공간 매장으로 행을 줄이면 줄인 문제의 해가 원래 문제의 거의 최적인 해가 된다.

# 직관

$A$ 가 $n\times d$ 행렬이고 $n$ 이 $d$ 보다 아주 크면, 최소제곱 문제 $\min_x\Vert Ax-b\Vert$ 의 비용은 행의 수 $n$ 에 비례한다. 행을 섞는 $m\times n$ 행렬 $S$ 로 $\min_x\Vert S(Ax-b)\Vert$ 를 풀면 비용이 $m$ 에 비례한다. [Johnson–Lindenstrauss 보조정리](johnson-lindenstrauss-lemma.md)는 점 유한 개 사이의 거리를 지키는 무작위 사영을 주지만, 여기서는 $x$ 가 무한히 많아 잔차 $Ax-b$ 도 무한히 많다.

$S$ 가 선형이라 잔차 $Ax-b$ 는 모두 $A$ 의 열과 $b$ 가 펼치는 부분공간 $U$ 에 있다. $U$ 의 정규직교 기저 $u_1,\dots,u_r$ 을 잡고 $U$ 의 벡터를 $y=c_1u_1+\cdots+c_ru_r$ 로 쓰면 $\Vert y\Vert^2=\Vert c\Vert^2$ 이다. 그래서 $S$ 가 $U$ 의 모든 벡터의 길이를 지키는지는 $r$ 개의 열을 가진 행렬 $SU$ 하나로 확인된다.

$n=4$ 에서 $u_1=(1,1,1,1)/2$ 와 $u_2=(1,-1,1,-1)/2$ 가 펼치는 $U$ 를 놓는다. 성분 넷을 둘씩 더해 둘로 줄이는 $S$ 를 생각한다. 첫째와 둘째, 셋째와 넷째를 더하면 $Su_1=(1,1)$, $Su_2=(0,0)$ 이 되어 $u_2$ 가 사라진다. 이 $S$ 로 줄인 최소제곱 문제는 $u_2$ 방향의 잔차를 보지 못한다.

첫째 짝에서만 둘째 성분의 부호를 바꿔 빼면 $Su_1=(0,1)$, $Su_2=(1,0)$ 이 되어 $SU$ 가 직교행렬이고, $U$ 의 모든 벡터의 길이가 그대로다. 짝과 부호를 무작위로 고르면, 이런 상쇄가 $U$ 의 어느 방향에서도 한쪽으로 치우치지 않는다. 그때 필요한 행의 수 $m$ 은 $n$ 이 아니라 $U$ 의 차원으로 정해진다.

# 정의

## 부분공간 매장

$U\subseteq\mathbb R^n$ 이 $r$ 차원 부분공간이고 $0\lt\varepsilon\lt 1$ 이면, $m\times n$ 행렬 $S$ 가 모든 $y\in U$ 에서 다음 부등식을 만족할 때 $S$ 를 $U$ 의 **$\varepsilon$ 부분공간 매장($\varepsilon$-subspace embedding)** 이라 한다.

$$
(1-\varepsilon)\Vert y\Vert^2\le\Vert Sy\Vert^2\le(1+\varepsilon)\Vert y\Vert^2
$$

$U$ 의 정규직교 기저를 열로 둔 $n\times r$ 행렬도 $U$ 로 쓰면, 이 조건은 $SU$ 의 특이값이 모두 $\lbrack\sqrt{1-\varepsilon},\sqrt{1+\varepsilon}\rbrack$ 에 있다는 것과 같다. 직관 절의 부호를 바꾼 $S$ 에서는 $SU$ 의 특이값이 둘 다 $1$ 이라 모든 $\varepsilon$ 에서 매장이고, 부호를 바꾸지 않은 $S$ 에서는 특이값 $0$ 이 있어 어떤 $\varepsilon\lt 1$ 에서도 매장이 아니다.

$U$ 를 모르는 채 $S$ 의 분포만 정하고, 어느 $r$ 차원 $U$ 에서도 확률 $1-\delta$ 이상으로 매장이 되게 한 무작위 행렬을 **망각 부분공간 매장(oblivious subspace embedding)** 이라 한다.

## Gauss 스케치와 CountSketch

성분이 독립인 표준 정규분포를 따르는 $m\times n$ 행렬 $G$ 로 놓은 $S=G/\sqrt m$ 을 **Gauss 스케치(Gaussian sketch)** 라 한다.

열마다 무작위로 고른 행 하나에만 무작위 부호 $\pm 1$ 을 두고 나머지를 $0$ 으로 둔 $m\times n$ 행렬을 **CountSketch** 라 한다[^1]. $Sy$ 의 $i$ 번째 성분은 행 $i$ 로 보내진 $y$ 의 성분들에 부호를 곱해 더한 값이다. 직관 절의 두 $S$ 는 행 고르기가 같고 부호만 다른 CountSketch 다. $Sy$ 를 계산하는 비용은 $y$ 의 $0$ 이 아닌 성분 수에 비례한다.

## 스케치하고 풀기

$S$ 를 뽑고 $\Vert S(Ax-b)\Vert$ 를 가장 작게 하는 $\tilde x$ 를 계산하는 방법을 **스케치하고 풀기(sketch-and-solve)** 라 한다. $SA$ 는 $m\times d$ 행렬이고, 줄인 문제는 QR 분해로 $O(md^2)$ 에 풀린다.

# 성질

## 스케치하고 풀기의 오차

$S$ 가 $A$ 의 열과 $b$ 가 펼치는 부분공간의 $\varepsilon$ 부분공간 매장이고 $x^\ast$ 가 원래 문제의 해이면 다음 부등식이 성립한다[^2].

$$
\Vert A\tilde x-b\Vert\le\sqrt{\frac{1+\varepsilon}{1-\varepsilon}}\thinspace\Vert Ax^\ast-b\Vert
$$

증명은 $A\tilde x-b$ 와 $Ax^\ast-b$ 가 모두 그 부분공간에 있다는 데서 시작한다. 그래서 다음 부등식이 차례로 성립한다. 가운데 부등식은 $\tilde x$ 가 줄인 문제의 최소점이라는 것이다.

$$
(1-\varepsilon)\Vert A\tilde x-b\Vert^2\le\Vert S(A\tilde x-b)\Vert^2\le\Vert S(Ax^\ast-b)\Vert^2\le(1+\varepsilon)\Vert Ax^\ast-b\Vert^2
$$

## 필요한 행의 수

Gauss 스케치는 $m=O\bigl((r+\log(1/\delta))/\varepsilon^2\bigr)$ 이면 확률 $1-\delta$ 이상으로 $r$ 차원 부분공간의 $\varepsilon$ 부분공간 매장이다[^3].

증명은 $U$ 의 단위구 위에서, 단위구의 모든 점에서 거리 $1/4$ 안에 한 점이 있는 점 $9^r$ 개 이하를 고르는 데서 시작한다. Johnson–Lindenstrauss 보조정리를 이 유한집합과 그 점들의 합과 차에 쓰고 확률의 합집합 상한을 취하면, $\log(9^r)$ 에 비례하는 $r$ 이 $m$ 에 들어간다. 단위구의 나머지 점은 고른 점들의 급수로 적어 오차를 모은다.

CountSketch 는 $m=O(r^2/(\delta\varepsilon^2))$ 이면 확률 $1-\delta$ 이상으로 매장이다[^4]. 행의 수는 Gauss 스케치보다 많지만 $SA$ 를 $A$ 의 $0$ 이 아닌 성분 수에 비례하는 시간에 계산한다. Gauss 스케치는 $SA$ 의 계산에 $O(mnd)$ 가 들어서 QR 분해보다 비싸질 수 있다.

## 비용의 비교

$n=10^7$, $d=100$, $\varepsilon=1/2$ 에서 QR 분해는 $nd^2=10^{11}$ 정도의 곱셈이 든다. CountSketch 로 $m=10^5$ 행으로 줄이면 $SA$ 는 성분 $nd=10^9$ 개를 한 번씩 더해 얻고, 줄인 문제의 QR 분해는 $md^2=10^9$ 이다. 상수와 $\delta$ 는 뺀 크기다.

# 활용

- 큰 최소제곱 문제. [선형회귀](linear-regression.md)의 계획행렬이 행이 아주 많을 때 스케치하고 풀기로 근사 해를 얻는다. 더 정확한 해가 필요하면 [스케치 전처리](sketch-and-precondition.md)로 $SA$ 의 QR 분해에서 얻은 $R$ 을 전처리로 써서 [LSQR](lsqr.md)을 돌린다. $AR^{-1}$ 의 조건수가 $\sqrt{(1+\varepsilon)/(1-\varepsilon)}$ 이하라서 반복 수가 $n$ 과 상관없이 작다[^3].
- 저계수 근사. [무작위 특이값 분해](randomized-svd.md)의 시험 행렬 $\Omega$ 대신 CountSketch 나 무작위 [Walsh–Hadamard 변환](walsh-hadamard-transform.md)을 쓰면 $A\Omega$ 의 계산이 빨라진다[^3].
- 자료 흐름. CountSketch 는 들어오는 성분마다 한 행에 부호를 곱해 더하기만 하므로, [Count-Min 스케치](count-min-sketch.md)처럼 행렬을 저장하지 않고 $SA$ 를 갱신한다.

[^1]: M. Charikar, K. Chen and M. Farach-Colton, "Finding frequent items in data streams", *Automata, Languages and Programming (ICALP 2002)*, Lecture Notes in Computer Science 2380, Springer, 2002, 693–703.

[^2]: T. Sarlós, "Improved approximation algorithms for large matrices via random projections", *47th Annual IEEE Symposium on Foundations of Computer Science* (2006), 143–152.

[^3]: D. P. Woodruff, "Sketching as a tool for numerical linear algebra", *Foundations and Trends in Theoretical Computer Science* 10 (2014), 1–157.

[^4]: K. L. Clarkson and D. P. Woodruff, "Low rank approximation and regression in input sparsity time", *Proceedings of the 45th Annual ACM Symposium on Theory of Computing* (2013), 81–90.

# 연관 문서

## 선수지식

- [Johnson–Lindenstrauss 보조정리](johnson-lindenstrauss-lemma.md)
- [선형회귀](linear-regression.md)

## 더 알아보기

- [레버리지 점수 표본추출](leverage-score-sampling.md)
- [스케치 전처리](sketch-and-precondition.md)

#linear_algebra #algorithms #probability #statistics
