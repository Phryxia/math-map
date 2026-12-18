# 레버리지 점수 표본추출

# 개요

**레버리지 점수 표본추출(leverage score sampling)** 은 행이 아주 많은 행렬에서 행 몇 개만 골라 작은 행렬을 만들 때, 각 행을 그 행의 레버리지에 비례하는 확률로 뽑는 방법이다. 측정값 백만 개 가운데 한 개만 어떤 변수를 보고 있으면, 행을 똑같은 확률로 뽑은 작은 문제는 그 변수를 거의 언제나 놓친다. 레버리지는 행 하나가 회귀 해를 얼마나 혼자 정하는지를 재는 수이고, 그 수에 비례해 뽑으면 필요한 행의 수가 열의 수로 정해진다.

# 직관

다음 $4\times 2$ 행렬 $A$ 로 최소제곱 문제 $\min_x\Vert Ax-b\Vert$ 를 푼다. 첫째 변수는 첫째 행만 보고, 둘째 변수는 나머지 세 행이 함께 본다.

$$
A=\begin{pmatrix}1&0\cr 0&1\cr 0&1\cr 0&1\end{pmatrix}
$$

행 둘을 똑같은 확률로 겹치지 않게 뽑으면 여섯 가지 가운데 셋이 첫째 행을 놓친다. 그 셋에서 뽑은 행렬은 첫째 열이 $0$ 이라 첫째 변수가 정해지지 않는다. 행이 백만 개이고 첫째 변수를 보는 행이 하나이면, 행을 천 개 뽑아도 그 행이 들어갈 확률은 $0.1$ 퍼센트다.

[선형회귀](linear-regression.md)의 모자 행렬 $A(A^{\mathsf T}A)^{-1}A^{\mathsf T}$ 의 대각원소가 각 행의 레버리지다. 이 $A$ 에서 $A^{\mathsf T}A=\mathrm{diag}(1,3)$ 이므로 레버리지는 첫째 행이 $1$, 나머지 셋이 $1/3$ 씩이고 합은 열의 수 $2$ 다. 첫째 행을 확률 $1/2$, 나머지를 $1/6$ 씩으로 뽑으면 한 번 뽑을 때 첫째 행이 나올 확률이 $1/4$ 에서 $1/2$ 로 오른다.

# 정의

## 레버리지 점수

$A$ 가 계수 $d$ 인 $n\times d$ 행렬이고 $U$ 가 $A$ 의 열공간의 정규직교 기저를 열로 둔 $n\times d$ 행렬이면, 행 $i$ 의 **레버리지 점수(leverage score)** 는 다음 값이다.

$$
\ell_i=\Vert e_i^{\mathsf T}U\Vert^2=e_i^{\mathsf T}A(A^{\mathsf T}A)^{-1}A^{\mathsf T}e_i
$$

$U^{\mathsf T}U=I$ 이므로 $\ell_1+\cdots+\ell_n=d$ 이고 각 $\ell_i$ 는 $0$ 과 $1$ 사이다. 직관 절에서 $U$ 의 열은 $(1,0,0,0)$ 과 $(0,1,1,1)/\sqrt3$ 이고, 행마다 제곱합이 $1$, $1/3$, $1/3$, $1/3$ 이다.

레버리지 점수의 최댓값에 $n/d$ 를 곱한 값 $\mu=(n/d)\max_i\ell_i$ 를 $A$ 의 **결맞음(coherence)** 이라 한다. $1\le\mu\le n/d$ 이고, 직관 절에서 $\mu=2$ 로 가장 큰 값이다.

## 레버리지 점수 표본추출

$p_i=\ell_i/d$ 로 두고, 행 번호 $i_1,\dots,i_m$ 을 확률 $p_i$ 로 독립으로 $m$ 번 뽑는다. $t$ 번째 행이 $e_{i_t}^{\mathsf T}/\sqrt{mp_{i_t}}$ 인 $m\times n$ 행렬 $S$ 를 레버리지 점수 표본추출 행렬이라 한다. 직관 절에서 첫째 행을 뽑으면 $S$ 의 행은 $e_1^{\mathsf T}/\sqrt{m/2}$ 이다.

나눗셈 $\sqrt{mp_{i_t}}$ 은 $\mathbb E\thinspace S^{\mathsf T}S=I$ 가 되게 한다. 그래서 $\Vert SAx\Vert^2$ 의 기댓값이 모든 $x$ 에서 $\Vert Ax\Vert^2$ 이다.

# 성질

## 부분공간 매장

$m\ge Cd\log(d/\delta)/\varepsilon^2$ 이면 레버리지 점수 표본추출 행렬 $S$ 는 확률 $1-\delta$ 이상으로 $A$ 의 열공간의 $\varepsilon$ [부분공간 매장](subspace-embeddings.md)이다. $C$ 는 절대상수다[^1].

증명은 다음 합의 고윳값이 모두 $1\pm\varepsilon$ 안에 있음을 보이는 데서 시작한다.

$$
U^{\mathsf T}S^{\mathsf T}SU=\frac1m\sum\frac{U^{\mathsf T}e_{i_t}e_{i_t}^{\mathsf T}U}{p_{i_t}}
$$

합은 $t=1,\dots,m$ 에 걸친다. 각 항은 양의 준정부호이고 기댓값이 $I/m$ 이다. 항의 가장 큰 고윳값은 $\ell_{i_t}/(mp_{i_t})=d/m$ 이다. [행렬 Chernoff 부등식](matrix-chernoff-inequality.md)을 $\mu_{\min}=\mu_{\max}=1$, 항의 상한 $d/m$ 으로 쓰면 고윳값이 $1\pm\varepsilon$ 밖으로 나갈 확률이 $2d\thinspace e^{-c\varepsilon^2m/d}$ 이하다.

레버리지 대신 똑같은 확률 $p_i=1/n$ 을 쓰면 항의 상한이 $n\ell_i/m$ 의 최댓값, 곧 $\mu d/m$ 이 된다. 같은 증명에서 $m$ 에 결맞음 $\mu$ 가 곱해지고, 직관 절처럼 $\mu$ 가 $n/d$ 에 가까우면 행을 거의 다 뽑아야 한다.

## 근사 레버리지 점수

$\ell_i$ 를 정확히 계산하려면 $A$ 의 QR 분해가 들어 최소제곱 문제를 푸는 비용과 같다. 대신 부분공간 매장 $\Pi$ 로 만든 $\Pi A$ 의 QR 분해에서 $R$ 을 얻고, $d\times k$ Gauss 행렬 $G$ 로 다음 값을 계산한다[^2].

$$
\tilde\ell_i=\Vert e_i^{\mathsf T}AR^{-1}G\Vert^2/k
$$

$AR^{-1}$ 의 특이값이 $1$ 근처에 있고 $G$ 가 [Johnson–Lindenstrauss 보조정리](johnson-lindenstrauss-lemma.md)로 행의 길이를 지키므로, $\tilde\ell_i$ 는 $\ell_i$ 의 상수배 안에 있다. 표본추출의 확률이 상수배 틀리면 필요한 $m$ 도 그 상수배만큼 늘어날 뿐이다.

# 활용

- 큰 최소제곱 문제. 뽑은 행으로 만든 작은 문제를 풀면 부분공간 매장 문서의 스케치하고 풀기 오차 상한이 그대로 성립한다[^1].
- [열 부분집합 선택](column-subset-selection.md)과 [CUR 분해](cur-decomposition.md). 뽑은 열 C, 뽑은 행 R, 가운데 작은 행렬 U 의 곱 CUR 로 행렬을 근사한다. 행렬의 상위 특이벡터로 계산한 열의 레버리지로 열을 뽑으면, 뽑은 열이 펼치는 공간이 계수가 낮은 근사의 오차를 상수배 안에서 지킨다[^3].
- [스펙트럼 희소화](spectral-sparsification.md). [그래프 Laplace 행렬](graph-laplacian.md)을 변마다의 계수 $1$ 행렬의 합으로 쓰면 변의 레버리지가 유효저항에 가중치를 곱한 값이고, 그 비율로 변을 뽑는 것이 유효저항 표본추출이다.
- 회귀 진단. 선형회귀에서 레버리지가 큰 관측은 적합값을 혼자 끌어당기는 영향점의 후보다. 표본추출은 같은 수를 반대로 써서, 혼자 해를 정하는 행을 반드시 남긴다.

[^1]: P. Drineas, M. W. Mahoney and S. Muthukrishnan, "Sampling algorithms for l2 regression and applications", *Proceedings of the Seventeenth Annual ACM-SIAM Symposium on Discrete Algorithms* (2006), 1127–1136.

[^2]: P. Drineas, M. Magdon-Ismail, M. W. Mahoney and D. P. Woodruff, "Fast approximation of matrix coherence and statistical leverage", *Journal of Machine Learning Research* 13 (2012), 3475–3506.

[^3]: M. W. Mahoney and P. Drineas, "CUR matrix decompositions for improved data analysis", *Proceedings of the National Academy of Sciences* 106 (2009), 697–702.

# 연관 문서

## 선수지식

- [부분공간 매장](subspace-embeddings.md)
- [행렬 Chernoff 부등식](matrix-chernoff-inequality.md)

## 더 알아보기

- [부분표본 무작위 Hadamard 변환](subsampled-randomized-hadamard-transform.md)
- [CUR 분해](cur-decomposition.md)

#linear_algebra #algorithms #probability #statistics
