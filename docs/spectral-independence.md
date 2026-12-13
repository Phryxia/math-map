# 스펙트럼 독립성

# 개요

**스펙트럼 독립성(spectral independence)** 은 정점마다 상태를 준 분포에서 한 정점의 상태가 다른 정점들의 확률을 얼마나 바꾸는지를 행렬로 모으고, 그 행렬의 가장 큰 고윳값이 작다는 조건이다. 세 정점 경로 위 독립집합의 균등분포에서 가운데 정점이 받는 영향을 더하면 $1$ 이 되어, 영향의 합이 $1$ 보다 작아야 쓸 수 있는 [Glauber 동역학](glauber-dynamics.md)의 Dobrushin 조건이 성립하지 않는다. 영향의 합 대신 영향 행렬의 가장 큰 고윳값을 보면 $2/3$ 이고, 이 고윳값이 모든 조건부 분포에서 작으면 Glauber 동역학의 혼합시간이 정점 수의 다항식으로 줄어든다.

# 직관

경로 $1-2-3$ 의 독립집합은 $\varnothing,\lbrace 1\rbrace,\lbrace 2\rbrace,\lbrace 3\rbrace,\lbrace 1,3\rbrace$ 다섯 개이고, 이들을 같은 확률로 뽑는다. 정점 $u$ 가 집합에 들어 있다는 조건과 들어 있지 않다는 조건에서 정점 $v$ 가 들어 있을 확률의 차를 $\Psi(u,v)$ 라 한다.

$1$ 이 들어 있으면 $2$ 는 들어갈 수 없고, $1$ 이 빠진 세 집합 $\varnothing,\lbrace 2\rbrace,\lbrace 3\rbrace$ 가운데 $2$ 를 가진 것은 하나다. $1$ 이 들어 있는 두 집합 $\lbrace 1\rbrace,\lbrace 1,3\rbrace$ 가운데 $3$ 을 가진 것은 하나이고, $1$ 이 빠진 세 집합 가운데 $3$ 을 가진 것도 하나다.

$$
\begin{aligned}
\Psi(1,2)&=0-\frac13=-\frac13\cr
\Psi(1,3)&=\frac12-\frac13=\frac16
\end{aligned}
$$

같은 계산을 모든 쌍에 하면 다음 행렬이 나온다. 행이 영향을 주는 정점 $u$, 열이 영향을 받는 정점 $v$ 다.

$$
\Psi=\begin{pmatrix}0&-1/3&1/6\cr -1/2&0&-1/2\cr 1/6&-1/3&0\end{pmatrix}
$$

둘째 행의 절댓값의 합이 $1$ 이다. 가운데 정점의 상태가 두 끝 정점의 확률을 각각 $1/2$ 씩 바꾼다. 그런데 $\Psi$ 의 고윳값은 $2/3$, $-1/6$, $-1/2$ 이고, $2/3$ 의 고유벡터는 $(2,-3,2)$ 다. 첫 행으로 확인하면 $1+1/3=4/3$ 이 고유벡터의 첫 성분 $2$ 의 $2/3$ 배다. 끝 정점과 가운데 정점이 서로 반대 방향으로 밀어서, 영향이 한 방향으로 쌓이는 정도는 행의 합보다 작다.

# 정의

## 영향 행렬

$V$ 위의 배치 $\sigma\in\lbrace 0,1\rbrace^V$ 의 분포 $\mu$ 에서 $\mu(\sigma_u=1)$ 이 $0$ 과 $1$ 사이인 정점 $u$ 들을 본다. $u\ne v$ 이면 **영향 행렬(influence matrix)** 의 성분을 다음으로 정하고, 대각 성분은 $0$ 으로 둔다[^1].

$$
\Psi_\mu(u,v)=\mu(\sigma_v=1\mid\sigma_u=1)-\mu(\sigma_v=1\mid\sigma_u=0)
$$

$p_u=\mu(\sigma_u=1)$ 로 두면 $\sigma_u$ 와 $\sigma_v$ 의 공분산이 $p_u(1-p_u)\Psi_\mu(u,v)$ 다.

$$
\begin{aligned}
\mathrm{Cov}(\sigma_u,\sigma_v)&=p_u\bigl(\mu(\sigma_v=1\mid\sigma_u=1)-\mu(\sigma_v=1)\bigr)\cr
&=p_u(1-p_u)\Psi_\mu(u,v)
\end{aligned}
$$

둘째 줄은 $\mu(\sigma_v=1)$ 을 $\sigma_u$ 의 두 경우로 나눠 쓴 것이다. 그래서 대각행렬 $D=\mathrm{diag}\bigl(p_u(1-p_u)\bigr)$ 에 대해 $D\Psi_\mu$ 가 공분산 행렬에서 대각을 뺀 것이고, $\Psi_\mu$ 는 대칭행렬과 닮음이어서 고윳값이 모두 실수다. 직관 절의 행렬은 독립집합의 균등분포, 곧 활동도 $1$ 인 [단단한 알갱이 모형](hard-core-model.md)의 영향 행렬이다.

## 스펙트럼 독립성

정점 몇 개의 상태를 정하는 것을 고정(pinning)이라 하고, 고정한 뒤의 조건부 분포를 $\mu^\tau$ 라 한다. 정점 $k$ 개를 고정한 모든 $\mu^\tau$ 에서 $\Psi_{\mu^\tau}$ 의 가장 큰 고윳값이 $\eta_k$ 이하이면 $\mu$ 를 수열 $(\eta_0,\dots,\eta_{n-2})$ 에 대해 **스펙트럼 독립(spectrally independent)** 이라 한다[^1]. 모든 $\eta_k$ 가 같은 $\eta$ 이면 상수 $\eta$ 로 스펙트럼 독립이라 한다. 직관 절의 분포에서 $\eta_0=2/3$ 이다.

## 여러 상태의 영향 행렬

정점마다 상태가 $q$ 가지인 배치 $\sigma\in\lbrack q\rbrack^V$ 의 분포에서는 행과 열을 정점과 상태의 쌍 $(u,i)$ 로 둔다. $\mu(\sigma_u=i)\gt 0$ 인 쌍들에 대해 $u\ne v$ 이면 성분을 다음으로 정하고, $u=v$ 인 성분은 $0$ 으로 둔다[^3].

$$
\Psi_\mu\bigl((u,i),(v,j)\bigr)=\mu(\sigma_v=j\mid\sigma_u=i)-\mu(\sigma_v=j)
$$

스펙트럼 독립성은 이 행렬의 가장 큰 고윳값으로 같은 방식으로 정의한다. 그래프의 정점에 색 $q$ 개를 칠하되 이웃한 두 정점의 색이 달라야 하는 배치, 곧 [그래프 색칠](graph-coloring.md)의 균등분포가 대표적인 예다.

# 성질

## 국소에서 전역으로

$\mu$ 가 수열 $(\eta_0,\dots,\eta_{n-2})$ 에 대해 스펙트럼 독립이고 모든 $k$ 에서 $\eta_k\lt n-k-1$ 이면, 정점 $n$ 개 위의 Glauber 동역학의 스펙트럼 간격 $\gamma$ 가 다음을 만족한다[^1].

$$
\gamma\ge\frac1n\prod_{k=0}^{n-2}\left(1-\frac{\eta_k}{n-k-1}\right)
$$

직관 절의 경로에서 정점 $1$ 을 집합에서 빼도록 고정하면 남은 독립집합은 $\varnothing,\lbrace 2\rbrace,\lbrace 3\rbrace$ 이고, 정점 $2,3$ 의 영향 행렬은 다음과 같다.

$$
\begin{pmatrix}0&-1/2\cr -1/2&0\end{pmatrix}
$$

고윳값은 $1/2$ 과 $-1/2$ 이다. 정점 $3$ 을 빼는 고정도 같은 행렬을 주고, 다른 고정에서는 영향 행렬이 영행렬이므로 $\eta_1=1/2$ 이다. $n=3$ 에서 하한의 곱은 $k=0,1$ 두 인수다.

$$
\begin{aligned}
\gamma&\ge\frac13\left(1-\frac{2/3}{2}\right)\left(1-\frac{1/2}{1}\right)\cr
&=\frac13\cdot\frac23\cdot\frac12=\frac19
\end{aligned}
$$

다섯 독립집합 위의 Glauber 동역학의 실제 스펙트럼 간격은 약 $0.138$ 이므로 하한 $1/9\approx 0.111$ 이 그 아래에 있다.

$\mu$ 가 상수 $\eta$ 로 스펙트럼 독립이면 이 정리의 따름정리로 스펙트럼 간격이 $n^{-O(1+\eta)}$ 이상이고, [혼합시간](mixing-time.md)이 $n$ 의 다항식이다[^1]. 증명은 배치들을 면으로 둔 단체 복합체를 만들고, 각 고정에서의 영향 행렬로 그 연결 고리의 두 번째 고윳값을 계산한 뒤, [고차원 Expander](high-dimensional-expanders.md)의 국소에서 전역으로 가는 정리(local-to-global theorem)를 쓴다.

## 상관 감쇠에서 얻는 스펙트럼 독립성

가장 큰 고윳값은 행의 절댓값의 합 이하이므로, 한 정점이 다른 모든 정점에 주는 영향의 합을 고정에 관계없이 상수로 누르면 스펙트럼 독립성이 나온다. 단단한 알갱이 모형에서 [Weitz 알고리즘](weitz-algorithm.md)의 자기 회피 걸음 나무로 그 합을 계산하면, 최대 차수 $\Delta$ 와 $0\lt\delta\lt 1$ 에 대해 다음 범위에서 $\eta=O(1/\delta)$ 다[^1].

$$
\lambda\le(1-\delta)\lambda_c(\Delta),\qquad\lambda_c(\Delta)=\frac{(\Delta-1)^{\Delta-1}}{(\Delta-2)^{\Delta}}
$$

그래서 이 범위 전체에서 Glauber 동역학의 혼합시간이 $n^{O(1/\delta)}$ 다. Dobrushin 조건은 $\lambda\lt 1/(\Delta-1)$ 까지만 쓸 수 있고, $\lambda_c(\Delta)$ 는 $\Delta\to\infty$ 에서 $e/\Delta$ 정도다.

## 최적 혼합

최대 차수가 상수이고 $\mu$ 가 상수 $\eta$ 로 스펙트럼 독립이면, Glauber 동역학의 혼합시간이 $O(n\log n)$ 이다[^2]. Chen, Liu, Vigoda 는 스펙트럼 독립성에서 엔트로피의 분해 부등식을 얻어 이것을 증명했고, 상수는 $\eta$ 와 $\Delta$ 에 따라 정해진다.

# 활용

- 단단한 알갱이 모형의 표본추출. 위 두 절로 유일성 문턱 $\lambda_c(\Delta)$ 아래 전체에서 독립집합을 근사적으로 고르게 뽑는 시간이 $O(n\log n)$ 이다.
- [Ising 모형](ising-model.md)과 두 상태 스핀계. 반강자성 Ising 모형도 정칙 나무의 유일성 범위에서 같은 방법으로 스펙트럼 독립성과 빠른 혼합이 증명된다[^2].
- 색칠의 표본추출. 최대 차수 $\Delta$ 가 상수인 삼각형 없는 그래프에서, 어떤 상수 $\alpha^\ast\approx 1.763$ 보다 큰 $\alpha$ 에 대해 색의 수가 $q\ge\alpha\Delta+1$ 이면 색칠의 균등분포가 상수 $\eta$ 로 스펙트럼 독립이고 Glauber 동역학의 혼합시간이 $n$ 의 다항식이다[^3].

[^1]: N. Anari, K. Liu, S. Oveis Gharan, Spectral independence in high-dimensional expanders and applications to the hardcore model, *Proceedings of FOCS 2020* (2020).
[^2]: Z. Chen, K. Liu, E. Vigoda, Optimal mixing of Glauber dynamics: entropy factorization via high-dimensional expansion, *Proceedings of STOC 2021* (2021).
[^3]: Z. Chen, A. Galanis, D. Štefankovič, E. Vigoda, Rapid mixing for colorings via spectral independence, *Proceedings of SODA 2021* (2021).

# 연관 문서

## 선수지식

- [Glauber 동역학](glauber-dynamics.md)
- [Weitz 알고리즘](weitz-algorithm.md)
- [고차원 Expander](high-dimensional-expanders.md)

## 더 알아보기

아직 연결한 문서가 없다.

#probability #algorithms #graph_theory #combinatorics
