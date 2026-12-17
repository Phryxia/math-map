# 무작위 블록 Krylov 방법

# 개요

**무작위 블록 Krylov 방법(randomized block Krylov method)** 은 [무작위 특이값 분해](randomized-svd.md)의 거듭제곱 판본에서 마지막 곱의 결과만 남기지 않고 중간 곱의 결과를 모두 모아, 그 벡터들이 펼치는 공간에서 상위 특이값과 특이벡터를 근사하는 방법이다. 상위 특이값과 그다음 특이값의 차가 작으면 거듭제곱 판본은 곱을 많이 해야 두 방향을 가른다. 블록 Krylov 방법은 같은 횟수의 곱으로 얻은 벡터를 버리지 않고 쓰므로, 필요한 곱의 횟수가 원하는 정확도의 제곱근에 반비례한다.

# 직관

$A=\mathrm{diag}(3,1,1/2)$ 의 가장 큰 특이값은 $3$ 이고, 계수 $1$ 근사로 낼 수 있는 가장 작은 오차는 둘째 특이값 $1$ 이다. $\omega=(1,1,1)$ 에서 거듭제곱 판본은 $A\omega=(3,1,1/2)$ 와 $AA^{\mathsf T}A\omega=(27,1,1/8)$ 을 차례로 계산하고 마지막 벡터만 쓴다. 이 벡터의 방향으로 만든 근사의 오차는 $1.0055$ 다.

같은 곱으로 이미 $A\omega$ 도 나왔다. 두 벡터가 펼치는 평면에서 $A$ 의 상위 방향을 고르면 오차가 $1.0002$ 다. 곱의 횟수는 같고, 최적값 $1$ 에서 벗어난 양이 $0.0055$ 에서 $0.0002$ 로 줄었다.

평면에는 $AA^{\mathsf T}A\omega$ 만이 아니라 $c_1A\omega+c_3(AA^{\mathsf T})A\omega$ 꼴의 벡터가 모두 있다. 이 가운데에서 둘째와 셋째 성분을 더 작게 만드는 계수를 고를 수 있으므로, 거듭제곱 하나보다 상위 방향에 더 가까운 벡터가 들어 있다.

# 정의

$A$ 가 $m\times n$ 실행렬, $\Omega$ 가 $n\times k$ Gauss 시험 행렬, $q\ge 0$ 이 정수이면 다음 $m\times k(q+1)$ 행렬을 **블록 Krylov 행렬(block Krylov matrix)** 이라 한다.

$$
K=\bigl\lbrack\thinspace A\Omega,\thinspace (AA^{\mathsf T})A\Omega,\thinspace \dots,\thinspace (AA^{\mathsf T})^qA\Omega\thinspace\bigr\rbrack
$$

$K$ 의 열을 QR 분해로 정규직교화한 $Q$ 를 얻고, $Q^{\mathsf T}AA^{\mathsf T}Q$ 의 상위 $k$ 개 고유벡터를 열로 둔 $\tilde U$ 로 $Z=Q\tilde U$ 를 만든다. $ZZ^{\mathsf T}A$ 를 계수 $k$ 근사로 쓰는 방법을 무작위 블록 Krylov 방법이라 한다[^1]. 직관 절은 $k=1$, $q=1$ 이고 $K$ 의 두 열이 $(3,1,1/2)$ 와 $(27,1,1/8)$ 이다.

$K$ 의 열공간은 $p(AA^{\mathsf T})A\Omega$ 꼴의 벡터 전체다. $p$ 는 차수가 $q$ 이하인 다항식이다. 거듭제곱 판본은 이 가운데 $p(x)=x^q$ 하나만 쓴다. 곱을 하나씩 할 때마다 열을 정규직교화하는 것은 [Krylov 부분공간 방법](krylov-subspace-methods.md)의 블록 [Lanczos 반복](lanczos-iteration.md)과 같다.

# 성질

## 간격과 무관한 수렴

$q=\Theta(\log n/\sqrt\varepsilon)$ 이면 확률 $0.99$ 이상으로 다음 부등식이 성립한다[^1].

$$
\Vert A-ZZ^{\mathsf T}A\Vert\le(1+\varepsilon)\sigma_{k+1}
$$

같은 상한을 거듭제곱 판본으로 얻으려면 $q=\Theta(\log n/\varepsilon)$ 이 든다[^1]. 두 상한 모두 $\sigma_k$ 와 $\sigma_{k+1}$ 의 차를 쓰지 않는다. 차가 작으면 상위 방향 하나하나를 맞히지는 못해도, 오차의 노름은 최적값의 $1+\varepsilon$ 배 안에 든다.

증명은 구간 $\lbrack 0,(1+\varepsilon)\sigma_{k+1}\rbrack$ 에서 절댓값이 $1$ 이하이고 그 밖에서 빨리 커지는 다항식을 [Chebyshev 다항식](chebyshev-polynomials.md)으로 만드는 데서 시작한다. 그러면 차수가 $1/\sqrt\varepsilon$ 에 비례해도 $\sigma\ge(1+\varepsilon)\sigma_{k+1}$ 에서 $n$ 의 거듭제곱 배만큼 커진다. 단항식 $x^q$ 로 같은 배율을 얻으려면 차수가 $1/\varepsilon$ 에 비례해야 한다. $K$ 의 열공간에 Chebyshev 다항식으로 만든 벡터가 들어 있으므로 그 공간의 최선은 그 벡터만큼 좋다.

## 비용

곱의 횟수는 거듭제곱 판본과 같이 $A$ 와 $A^{\mathsf T}$ 를 $q$ 번씩 더한 $2q+1$ 번이다. 저장하는 행렬이 $m\times k$ 에서 $m\times k(q+1)$ 로 커지고, 정규직교화와 작은 고유분해에 $O(mk^2q^2)$ 이 더 든다. $q$ 가 작아지는 만큼 곱의 비용이 크게 줄면 이 값이 남는다.

# 활용

- 상위 특이값의 간격이 작은 자료행렬의 주성분. [주성분 분석](principal-component-analysis.md)에서 고윳값이 천천히 줄어드는 공분산의 상위 성분을 거듭제곱 판본보다 적은 곱으로 근사한다.
- 고윳값 계산. 대칭 행렬에서는 $AA^{\mathsf T}$ 대신 $A$ 를 곱해 블록 Lanczos 반복이 되고, Lanczos 반복처럼 상위 고윳값을 근사한다.

[^1]: C. Musco and C. Musco, "Randomized block Krylov methods for stronger and faster approximate singular value decomposition", *Advances in Neural Information Processing Systems* 28 (2015).

# 연관 문서

## 선수지식

- [무작위 특이값 분해](randomized-svd.md)
- [Krylov 부분공간 방법](krylov-subspace-methods.md)

## 더 알아보기

아직 연결한 문서가 없다.

#linear_algebra #algorithms #probability
