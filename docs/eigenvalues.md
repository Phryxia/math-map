# 고윳값

# 개요

**고유벡터(eigenvector)** 는 [선형사상](linear-maps.md)이 방향을 바꾸지 않고 배율만 곱하는 벡터이고, 그 배율이 **고윳값(eigenvalue)** 이다. 고유벡터로 된 기저를 잡으면 사상은 대각행렬이 되어, 거듭제곱·지수·점화식 같은 반복 적용 문제가 스칼라 계산으로 나뉜다. 고윳값은 특성다항식의 근으로 계산하고, 대각화 가능성은 각 고윳값의 기하적 중복도와 대수적 중복도가 같은지로 판정한다[^1]. 대각화가 안 되는 경우에도 Cayley–Hamilton 정리와 Jordan 형이 구조를 준다.

# 직관

행렬이 벡터를 늘이고 돌리는 가운데, 돌지 않고 늘어나기만 하는 방향이 고유벡터다. 행렬 $A$ 를 다음 행렬로 둔다.

$$
A=\begin{pmatrix}2&1\cr 1&2\end{pmatrix}
$$

$(1,1)$ 방향은 $3$ 배로, $(1,-1)$ 방향은 $1$ 배로 간다. 이 두 방향을 축으로 삼으면 $A$ 는 대각행렬 $\mathrm{diag}(3,1)$ 이고, $A$ 를 $k$ 번 적용한 결과는 각 축에서 $3^k$ 배와 $1$ 배다.

행렬 $N$ 은 다음 행렬로 둔다.

$$
N=\begin{pmatrix}0&1\cr 0&0\end{pmatrix}
$$

$N$ 은 $(x,y)$ 를 $(y,0)$ 으로 보낸다. $(y,0)=\lambda(x,y)$ 이려면 $\lambda y=0$ 이고 $y=\lambda x$ 이므로, $0$ 이 아닌 해는 $\lambda=0$, $y=0$ 인 $(x,0)$ 뿐이다. 늘어나기만 하는 방향이 하나뿐이어서 그 방향 두 개로 축을 세울 수 없다.

# 정의

$V$ 를 체 $F$ 위의 유한차원 [벡터 공간](vector-spaces.md), $T$ 를 $V$ 에서 $V$ 로 가는 선형사상이라 하자. **고윳값(eigenvalue)** 은 $0$ 이 아닌 벡터 $v$ 에 대해 다음 두 식을 만족하는 스칼라 $\lambda$ 이고, 그 $v$ 를 $\lambda$ 에 대한 **고유벡터(eigenvector)** 라 한다.

$$
\begin{gathered}
Tv=\lambda v \cr
v\neq 0
\end{gathered}
$$

직관 절의 $A$ 에서 $A(1,1)=(3,3)$ 이므로 $3$ 은 고윳값이고 $(1,1)$ 은 고유벡터다. $N$ 의 고윳값은 $0$ 하나다.

고윳값 $\lambda$ 의 **고유공간(eigenspace)** $E_\lambda$ 와 **기하적 중복도(geometric multiplicity)** 는 다음 두 식으로 정한다.

$$
\begin{gathered}
E_\lambda=\ker(\lambda I-T) \cr
m_{\mathrm{geo}}(\lambda)=\dim E_\lambda
\end{gathered}
$$

곧 고유공간은 $\lambda I-T$ 의 핵이고, 그 차원이 기하적 중복도다. $A$ 의 $E_3$ 은 $(1,1)$ 이 생성하는 직선이고 $N$ 의 $E_0$ 은 $(1,0)$ 이 생성하는 직선이므로, 두 기하적 중복도가 모두 $1$ 이다.

$n$ 차 정사각행렬 $A$ 의 **특성다항식(characteristic polynomial)** 은 [행렬식](determinants.md)으로 정의하는 다음 다항식이다.

$$
\chi_A(\lambda)=\det(\lambda I-A)
$$

이 다항식은 최고차 계수가 $1$ 인 $n$ 차 다항식이다. $\lambda$ 가 그 근으로 나타나는 중복도가 **대수적 중복도(algebraic multiplicity)** 다. 직관 절의 $A$ 는 $\chi_A(\lambda)=(\lambda-2)^2-1=(\lambda-1)(\lambda-3)$ 이다. $N$ 은 $\chi_N(\lambda)=\lambda^2$ 이므로 고윳값 $0$ 의 대수적 중복도가 $2$ 이고 기하적 중복도 $1$ 보다 크다.

가역행렬 $P$ 가 있어 $A$ 를 다음 꼴로 쓸 수 있으면, 곧 $P^{-1}AP$ 가 대각행렬이면 $A$ 가 **대각화 가능(diagonalizable)** 하다고 한다.

$$
A=P\thinspace\mathrm{diag}(\lambda_1,\dots,\lambda_n)\thinspace P^{-1}
$$

직관 절의 $A$ 는 고유벡터 $(1,1)$, $(1,-1)$ 을 열로 하는 다음 $P$ 로 $P^{-1}AP=\mathrm{diag}(3,1)$ 이 되어 대각화 가능하다.

$$
P=\begin{pmatrix}1&1\cr 1&-1\end{pmatrix}
$$

# 성질

## 특성다항식의 근

$\lambda$ 가 고윳값인 것과 $\chi_A(\lambda)=0$ 인 것은 동치다. $\lambda I-A$ 의 핵이 $0$ 이 아닌 벡터를 포함하는 것과 $\lambda I-A$ 가 가역이 아닌 것이 동치이기 때문이다. $A=P\thinspace\mathrm{diag}(\lambda_1,\dots,\lambda_n)\thinspace P^{-1}$ 이면 $P$ 의 열이 고유벡터이고 대각 성분이 대응하는 고윳값이다.

## 고유벡터의 선형독립

서로 다른 고윳값에 대응하는 고유벡터들은 선형독립이다. 최소 개수의 반례 관계식을 잡고 양변에 $(T-\lambda_1 I)$ 를 적용하면 $\lambda_1$ 항이 사라져 더 짧은 관계식이 나오는데, 이는 최소성에 모순이다. 따라서 서로 다른 고윳값이 $n$ 개면 자동으로 대각화 가능하다.

## 중복도 부등식과 대각화 판정

기하적 중복도는 대수적 중복도를 넘지 않으므로 다음 부등식이 성립한다.

$$
1\le m_{\mathrm{geo}}(\lambda)\le m_{\mathrm{alg}}(\lambda)
$$

따라서 대각화 가능은 두 조건이 함께 성립하는 것과 동치다[^1]. 첫째는 특성다항식이 $F$ 안에서 일차식들의 곱으로 완전히 분해되는 것(대수적 중복도의 합이 $n$)이고, 둘째는 각 고윳값에서 기하적 중복도가 대수적 중복도와 같은 것이다.

첫 조건만 깨지는 예로 [실수](real-numbers.md) 위의 다음 회전행렬은 실고윳값이 없지만 [복소수](complex-numbers.md) 위에서는 $\pm i$ 로 대각화된다.

$$
\begin{pmatrix}0&-1\cr 1&0\end{pmatrix}
$$

두 번째 조건이 깨지는 예가 위의 $N$ 이다. 대수적으로 닫힌 체 위에서는 이 경우에도 대각 성분이 고윳값이고 그 바로 위가 $1$ 인 블록 꼴까지 간다[^3].

## 대각합과 행렬식

특성다항식의 계수를 비교하면 다음 두 식을 얻는다.

$$
\begin{gathered}
\mathrm{tr}A=\sum\lambda_i \cr
\det A=\prod\lambda_i
\end{gathered}
$$

합과 곱은 $i=1$ 부터 $n$ 까지 걸친다. 고윳값을 중복도까지 세면 합이 대각합, 곱이 행렬식이다. 이는 대각화 여부와 무관하게 대수적으로 닫힌 체 위에서 성립한다. 특히 $A$ 가 가역인 것은 $0$ 이 고윳값이 아닌 것과 동치다.

## Cayley–Hamilton

모든 정사각행렬은 자기 자신의 특성다항식을 만족하는 다음 등식이 성립한다[^1][^3].

$$
\chi_A(A)=0
$$

증명은 대각화 가능한 [행렬](matrices.md)에서 시작한다. 그 경우 각 고유방향에서 $\chi_A(\lambda_i)=0$ 이므로 자명하다. 일반 행렬은 대각화 가능한 행렬의 극한(또는 대수적 닫힘 위에서 삼각화)으로 다루거나, 다음 adjugate 항등식을 다항식 환에서 전개해 얻는다.

$$
(\lambda I-A)\cdot\mathrm{adj}(\lambda I-A)=\chi_A(\lambda)I
$$

실용적 결과로 $A^n$ 이 더 낮은 차수의 거듭제곱들로 표현되고, 가역행렬의 역행렬이 $A$ 의 다항식이 된다.

## 유사불변량

$P^{-1}AP$ 는 $A$ 와 같은 특성다항식, 같은 고윳값, 같은 중복도를 갖는다. 반대로 같은 특성다항식을 가져도 유사하지 않을 수 있다. 위의 $N$ 과 영행렬은 특성다항식이 모두 $\lambda^2$ 이지만 계수가 다르다. 완전한 분류는 [Jordan 표준형](jordan-canonical-form.md)이나 불변인자가 한다.

# 활용

## 거듭제곱과 점화식

대각화된 행렬의 $k$ 제곱은 대각 성분을 $k$ 제곱하면 되므로 다음 식이 나온다.

$$
A^k=P\thinspace\mathrm{diag}(\lambda_1^k,\dots,\lambda_n^k)\thinspace P^{-1}
$$

Fibonacci 점화식은 다음 행렬의 거듭제곱이다.

$$
\begin{pmatrix}1&1\cr 1&0\end{pmatrix}
$$

그 고윳값은 황금비와 그 켤레이고, 거기서 다음 두 식, 곧 고윳값과 Binet 공식이 나온다.

$$
\begin{gathered}
\lambda_{\pm}=\frac{1\pm\sqrt5}{2} \cr
F_k=\frac{\lambda_+^k-\lambda_-^k}{\sqrt5}
\end{gathered}
$$

## 확률과 동역학

[Markov 연쇄](markov-chains.md)의 전이행렬은 고윳값 $1$ 과 그에 대응하는 정상분포를 갖는다. 두 번째로 큰 고윳값의 절댓값이 수렴 속도를 지배한다. 연속시간에서는 [상미분방정식](ordinary-differential-equations.md) 선형계 $x'=Ax$ 의 해가 다음 꼴로 고윳값의 [지수함수](exponential-function.md)로 분해되고, 실부의 부호가 안정성을 결정한다.

$$
x(t)=\sum c_i e^{\lambda_i t}v_i
$$

합은 $A$ 의 고유벡터 $v_i$ 로 된 기저 전체에 걸친다.

## 그래프와 수치계산

[그래프 Laplacian](graph-laplacian.md)의 고윳값은 연결성과 확장성을 잰다. [유효저항](effective-resistance.md)과 [랜덤 워크](random-walks.md)의 혼합시간이 이 스펙트럼으로 표현된다. 수치 계산에서는 특성다항식의 근을 구하지 않고 QR(orthogonal-triangular) 분해를 쓰는 [QR 알고리즘](qr-algorithm.md)이나 거듭제곱 반복을 쓴다. 특성다항식의 근을 직접 구하는 방식은 계수의 미소 오차가 근을 크게 흔들어 쓰이지 않는다.

실대칭행렬은 고유벡터를 직교로 고를 수 있고, 그 진술이 [스펙트럼 정리](spectral-theorem.md)다[^2].

[^1]: Irena Penev, Linear Algebra 2, Lecture 19 — The Cayley–Hamilton theorem, Diagonalization, Charles University. https://iuuk.mff.cuni.cz/~ipenev/LA2S2023Lecture19slides.pdf
[^2]: Oliver Knill, Math 21b — Diagonalization, Harvard University. https://abel.math.harvard.edu/archive/21b_fall_03/handouts/diagonalization.pdf
[^3]: Gabriel Day, The Cayley–Hamilton and Jordan Normal Form Theorems, University of Chicago REU 2017. https://math.uchicago.edu/~may/REU2017/REUPapers/Day.pdf

# 연관 문서

## 선수지식

- [행렬식](determinants.md)
- [선형사상](linear-maps.md)

## 더 알아보기

### 구조 정리

- [최소다항식](minimal-polynomial.md)
- [Schur 분해](schur-decomposition.md)
- [스펙트럼 정리](spectral-theorem.md)
- [Jordan 표준형](jordan-canonical-form.md)

### 스펙트럼이 쓰이는 곳

- [Gershgorin 원판 정리](gershgorin-circle-theorem.md)
- [고윳값 조건수](eigenvalue-condition-number.md)
- [거듭제곱법](power-iteration.md)
- [정지 반복법](stationary-iterative-methods.md)
- [Perron–Frobenius 정리](perron-frobenius.md)
- [Expander 그래프](expander-graphs.md)
- [초입방체 그래프](hypercube-graphs.md)
- [군의 표현](group-representations.md)
- [Wigner 반원법칙](wigner-semicircle.md)
- [Lax 쌍](lax-pairs.md)

#linear_algebra #algebra #probability #analysis
