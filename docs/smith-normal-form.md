# Smith 표준형

# 개요

**Smith 표준형(Smith normal form)** 은 정수 성분 행렬에 정수 범위의 행 연산과 열 연산을 해서 얻는, 대각선에만 수가 있고 각 대각성분이 다음 성분을 나누는 행렬이다. 원소 $a,b$ 가 생성하고 관계 $2a+4b=0$, $6a+8b=0$ 을 만족하는 아벨군이 어떤 군인지는 관계식만 보아서는 알 수 없다. 관계식의 계수 행렬을 Smith 표준형 $\mathrm{diag}(2,4)$ 로 바꾸면 이 군이 $\mathbb Z/2\oplus\mathbb Z/4$ 와 같다는 것이 대각성분에서 바로 읽힌다.

# 직관

관계식의 계수를 행마다 적는다.

$$
A=\begin{pmatrix}2&4\cr 6&8\end{pmatrix}
$$

둘째 관계식에서 첫째의 $3$ 배를 빼도 같은 군을 정의하므로 행 연산은 허용된다. 그러면 둘째 행이 $(0,-4)$ 이다. 생성원을 $a'=a+2b$, $b$ 로 바꾸면 첫째 관계식이 $2a'=0$ 이 되는데, 행렬에서는 둘째 열에서 첫째 열의 $2$ 배를 빼는 열 연산이다. 둘째 행에 $-1$ 을 곱하면 다음 변환이 나온다.

$$
\begin{pmatrix}2&4\cr 6&8\end{pmatrix}\to\begin{pmatrix}2&4\cr 0&-4\end{pmatrix}\to\begin{pmatrix}2&0\cr 0&-4\end{pmatrix}\to\begin{pmatrix}2&0\cr 0&4\end{pmatrix}
$$

관계식이 $2a'=0$, $4b=0$ 으로 바뀌므로 군은 $\mathbb Z/2\oplus\mathbb Z/4$ 이고 원소는 $8$ 개다.

정수에서는 나눗셈을 할 수 없어 Gauss 소거처럼 피벗으로 나누어 $0$ 을 만들 수 없다. 첫 행이 $(4,6)$ 이면 둘째 열에서 첫째 열을 빼 $(4,2)$, 두 열을 바꿔 $(2,4)$, 둘째 열에서 첫째 열의 $2$ 배를 빼 $(2,0)$ 이 된다. 이 과정은 $4$ 와 $6$ 에 [유클리드 알고리즘](euclidean-algorithm.md)을 쓴 것이고, 남는 피벗은 최대공약수 $2$ 다.

# 정의

$R$ 는 주아이디얼정역(principal ideal domain, PID)이다. $\mathbb Z$ 와 체 위의 일변수 다항식환이 예다.

## 행렬의 동치

$R$ 성분의 $m\times n$ 행렬 $A$, $B$ 에 대해 $R$ 성분의 가역행렬 $P$, $Q$ 가 있어 $B=PAQ$ 이면 $A$ 와 $B$ 가 **동치(equivalent)** 라 한다. 가역행렬은 [행렬식](determinants.md)이 $R$ 의 단원인 행렬이다. 직관 절의 행 연산은 왼쪽에, 열 연산은 오른쪽에 그런 행렬을 곱한 것이므로 $A$ 와 $\mathrm{diag}(2,4)$ 는 동치다.

## Smith 표준형

$m\times n$ 행렬 $D$ 가 다음 꼴이고 $0$ 이 아닌 $d_i$ 들이 $d_1\mid d_2\mid\cdots\mid d_r$ 을 만족하면 $D$ 를 Smith 표준형이라 한다.

$$
D=\mathrm{diag}(d_1,\dots,d_r,0,\dots,0)
$$

행렬 $A$ 와 동치인 Smith 표준형의 $d_1,\dots,d_r$ 을 $A$ 의 **불변인자(invariant factors)** 라 한다. 직관 절의 $A$ 는 불변인자가 $2,4$ 다. $\mathrm{diag}(2,3)$ 은 $2$ 가 $3$ 을 나누지 않으므로 Smith 표준형이 아니고, Smith 표준형은 $\mathrm{diag}(1,6)$ 이다.

## 행렬식 인자

$A$ 의 $k\times k$ 소행렬식 전체의 최대공약수를 $A$ 의 $k$ 번째 **행렬식 인자(determinantal divisor)** $\Delta_k$ 라 하고 $\Delta_0=1$ 로 둔다. 직관 절의 $A$ 는 성분의 최대공약수가 $2$ 이므로 $\Delta_1=2$ 이고, $\det A=-8$ 이므로 $\Delta_2=8$ 이다. 최대공약수는 단원배를 무시하고 정한다.

# 성질

## 존재

PID 위의 모든 행렬은 Smith 표준형과 동치다[^1]. 증명은 $R$ 가 [유클리드 정역](euclidean-domains.md)일 때 아래 단계로 한다.

1. $0$ 이 아닌 성분 가운데 크기가 가장 작은 것을 행과 열을 바꿔 $(1,1)$ 위치로 옮긴다.
2. 첫 행과 첫 열의 다른 성분을 $(1,1)$ 성분으로 나눈 몫만큼 빼 나머지로 바꾼다. 나머지가 $0$ 이 아니면 $(1,1)$ 성분보다 작으므로 1 단계로 돌아간다. 크기가 줄어들기만 하므로 이 반복은 끝난다.
3. 첫 행과 첫 열이 $(1,1)$ 성분 $d$ 말고 모두 $0$ 이 됐는데 $d$ 가 나누지 않는 성분 $a_{ij}$ 가 남아 있으면, $i$ 행을 첫 행에 더하고 2 단계로 돌아간다. 그러면 $(1,1)$ 성분이 $d$ 와 $a_{ij}$ 의 최대공약수로 줄어든다.
4. 나머지 $(m-1)\times(n-1)$ 블록에 같은 일을 한다.

일반 PID 에서는 2 단계의 나눗셈 대신 Bézout 항등식 $ua+vb=\gcd(a,b)$ 로 만든 $2\times2$ 가역행렬을 쓴다.

## 유일성

Smith 표준형은 단원배를 빼면 하나뿐이다[^1]. $1\le k\le r$ 이면 불변인자는 행렬식 인자에서 다음 식으로 정해진다.

$$
d_k=\frac{\Delta_k}{\Delta_{k-1}}
$$

[Cauchy–Binet 공식](cauchy-binet-formula.md)으로 $PAQ$ 의 $k\times k$ 소행렬식은 $A$ 의 $k\times k$ 소행렬식들의 $R$ 계수 결합이므로 $\Delta_k(A)$ 는 $\Delta_k(PAQ)$ 를 나눈다. $A=P^{-1}(PAQ)Q^{-1}$ 이므로 반대로도 나누어, 행렬식 인자는 동치에서 바뀌지 않는다. Smith 표준형 $D$ 에서는 $\Delta_k(D)=d_1\cdots d_k$ 이므로 위 식이 나온다. 직관 절의 $A$ 에서 $d_1=2$, $d_2=8/2=4$ 다.

## 몫가군의 분해

$A$ 의 Smith 표준형이 $\mathrm{diag}(d_1,\dots,d_r,0,\dots,0)$ 이면 $A$ 의 행이 생성하는 부분가군으로 $R^n$ 을 나눈 몫은 다음 가군과 동형이다.

$$
R^n/R^mA\cong R/(d_1)\oplus\cdots\oplus R/(d_r)\oplus R^{n-r}
$$

$PAQ=D$ 에서 $Q$ 는 $R^n$ 의 기저를, $P$ 는 관계의 생성계를 바꿀 뿐이므로 두 몫이 같다. $d_i$ 가 단원인 항은 $0$ 이다. 이것이 [PID 위의 유한생성 가군](finitely-generated-modules.md)의 구조정리이고, 직관 절의 $\mathbb Z/2\oplus\mathbb Z/4$ 가 그 예다.

# 활용

- 일차 Diophantus 연립방정식 $Ax=b$ 의 정수해는 $D=PAQ$ 로 바꾼 $Dy=Pb$ 에서 각 $y_i$ 를 따로 풀고 $x=Qy$ 로 돌아가 구한다. $d_i$ 가 $Pb$ 의 $i$ 번째 성분을 나누지 않으면 정수해가 없다.
- [호몰로지](homology.md)를 계산할 때 경계 행렬의 Smith 표준형에서 $1$ 이 아닌 불변인자가 꼬임 부분을 주고, 불변인자의 개수인 경계 행렬의 계수로 Betti 수를 계산한다.
- [유리 표준형](rational-canonical-form.md)은 $xI-A$ 를 체 $k$ 위의 다항식환 $k\lbrack x\rbrack$ 성분 행렬로 보고 Smith 표준형으로 바꿔 얻은 불변인자로 만든다. 두 정사각행렬이 유사할 필요충분조건은 이 불변인자가 같다는 것이다.

[^1]: H. J. S. Smith, "On systems of linear indeterminate equations and congruences", *Philosophical Transactions of the Royal Society of London* 151 (1861), 293–326.

# 연관 문서

## 선수지식

- [유클리드 정역](euclidean-domains.md)
- [Cauchy–Binet 공식](cauchy-binet-formula.md)

## 더 알아보기

- [PID 위의 유한생성 가군](finitely-generated-modules.md)

#ring_theory #linear_algebra #algebra #algorithms
