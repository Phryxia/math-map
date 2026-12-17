# Jordan–Chevalley 분해

# 개요

**Jordan–Chevalley 분해(Jordan–Chevalley decomposition)** 는 정사각행렬을 대각화 가능한 행렬과 거듭제곱하면 $0$ 이 되는 행렬의 합으로, 두 행렬이 서로 교환하게 쪼개는 방법이다. 행렬의 거듭제곱 $A^{100}$ 을 계산할 때 $A$ 가 대각행렬이면 대각성분만 거듭제곱하면 되지만, 대각화되지 않는 행렬은 그렇게 할 수 없다. 이 분해로 $A=S+N$ 으로 쓰면 $S$ 와 $N$ 이 교환하므로 이항정리를 쓸 수 있고, $N$ 의 거듭제곱이 곧 $0$ 이 되어 전개가 몇 항에서 끝난다.

# 직관

다음 행렬의 거듭제곱을 구한다.

$$
A=\begin{pmatrix}1&1&0\cr 0&1&0\cr 0&0&2\end{pmatrix}
$$

$A$ 를 대각 부분 $S=\mathrm{diag}(1,1,2)$ 와 나머지 $N=E_{12}$ 로 가른다. 여기서 $E_{12}$ 는 $(1,2)$ 성분만 $1$ 인 행렬이다. $N^2=0$ 이고, $S$ 는 첫 두 좌표에 $1$ 을 곱하므로 $SN=NS=N$ 이다. 두 행렬이 교환하므로 이항정리를 쓸 수 있고, $N^2$ 이후의 항이 사라져 다음 등식이 나온다.

$$
A^k=(S+N)^k=S^k+kS^{k-1}N=\begin{pmatrix}1&k&0\cr 0&1&0\cr 0&0&2^k\end{pmatrix}
$$

대각 부분과 나머지로 가르는 것이 늘 이렇게 되지는 않는다. $B=\mathrm{diag}(1,2)+E_{12}$ 에서 $\mathrm{diag}(1,2)E_{12}=E_{12}$ 이고 $E_{12}\mathrm{diag}(1,2)=2E_{12}$ 이므로 두 부분이 교환하지 않아 이항정리를 쓸 수 없다. $B$ 는 고윳값 $1$ 과 $2$ 가 달라 그 자체로 대각화 가능하므로, 교환하는 쪼개기는 $B=B+0$ 이다. 그래서 교환하는 쪼개기는 성분의 위치만 보고 정할 수 없다. 아래 정의대로 고윳값별 [Jordan 표준형](jordan-canonical-form.md)의 대각 부분을 원래 기저로 옮겨 얻는다.

# 정의

체 $F$ 는 대수적으로 닫혀 있고 $V$ 는 $F$ 위의 유한차원 벡터공간이다.

## 반단순 사상

$V$ 의 선형사상 $s$ 가 대각화 가능하면 $s$ 를 **반단순(semisimple)** 이라 한다. 대수적으로 닫힌 체 위에서 이것은 [최소다항식](minimal-polynomial.md)에 중근이 없는 것과 동치다. 직관 절의 $S$ 와 $B$ 는 반단순이고, $A$ 는 최소다항식이 $(t-1)^2(t-2)$ 라 반단순이 아니다.

## Jordan–Chevalley 분해

선형사상 $x$ 를 다음 두 식을 만족하는 두 사상 $x_s$, $x_n$ 으로 쓰는 것을 $x$ 의 **Jordan–Chevalley 분해** 라 한다.

$$
\begin{gathered}
x=x_s+x_n\cr
x_sx_n=x_nx_s
\end{gathered}
$$

여기서 $x_s$ 는 반단순이고 $x_n$ 은 어떤 거듭제곱이 $0$ 인 멱영(nilpotent) 사상이다. $x_s$ 를 $x$ 의 **반단순 부분(semisimple part)**, $x_n$ 을 **멱영 부분(nilpotent part)** 이라 한다. 직관 절의 $A$ 는 $A_s=S$, $A_n=N$ 이고, $B$ 는 $B_s=B$, $B_n=0$ 이다.

# 성질

## 존재와 유일성

모든 $x$ 는 Jordan–Chevalley 분해를 가지고, 분해는 하나뿐이다. 또 상수항이 없는 다항식 $p,q$ 가 있어 $x_s=p(x)$, $x_n=q(x)$ 이다[^1].

증명은 $x$ 의 특성다항식을 고윳값별로 인수분해하는 데서 시작한다. $x$ 의 서로 다른 고윳값을 $a_i$, 그 중복도를 $m_i$ 라 하고, $V_i$ 를 $a_i$ 의 일반화 고유공간이라 한다.

1. [중국인의 나머지 정리](chinese-remainder-theorem.md)를 다항식환 $F[t]$ 에 쓰면, 모든 $i$ 에 대해 $p\equiv a_i\pmod{(t-a_i)^{m_i}}$ 이고 $p\equiv0\pmod t$ 인 다항식 $p$ 가 있다. $(x-a_i)^{m_i}$ 는 $V_i$ 에서 $0$ 이므로 $p(x)$ 는 $V_i$ 에서 $a_i$ 배다. 따라서 $x_s=p(x)$ 는 반단순이고 $x_n=x-p(x)$ 는 각 $V_i$ 에서 $x-a_i$ 라 멱영이다. 둘 다 $x$ 의 다항식이므로 교환한다.
2. 유일성. $x=s+n$ 이 다른 분해이면 $s$ 와 $n$ 은 $x$ 와 교환하므로 $x$ 의 다항식인 $x_s,x_n$ 과도 교환한다. $x_s-s=n-x_n$ 에서 왼쪽은 교환하는 반단순 사상의 차라 반단순이고, 오른쪽은 교환하는 멱영 사상의 차라 멱영이다. 반단순이면서 멱영인 사상은 $0$ 이다.

직관 절의 $A$ 에서는 $(t-1)^2$ 로 나눈 나머지가 $1$ 이고 $t-2$ 로 나눈 나머지가 $2$ 인 다항식 $1+(t-1)^2$ 을 쓰면 $A^2-2A+2I=\mathrm{diag}(1,1,2)=S$ 다. 이 다항식은 상수항이 $2$ 이고, 위 증명의 $p$ 는 $t$ 로 나눈 나머지가 $0$ 이라는 조건을 더해 상수항을 없앤 것이다.

## 교환과 불변 부분공간

$x_s$ 와 $x_n$ 이 $x$ 의 다항식이므로 두 가지 성질이 따라 나온다.

- $x$ 와 교환하는 사상은 $x_s$, $x_n$ 과도 교환한다.
- $x$ 가 보존하는 부분공간 $W$ 는 $x_s$, $x_n$ 도 보존하고, $x$ 를 $W$ 에 제한한 사상의 분해는 $x_s$, $x_n$ 을 $W$ 에 제한한 것이다.

## 딸림사상의 분해

$\mathfrak{gl}(V)$ 위의 사상 $\mathrm{ad}\thinspace x(y)=xy-yx$ 는 다음 등식으로 갈린다.

$$
\mathrm{ad}\thinspace x=\mathrm{ad}\thinspace x_s+\mathrm{ad}\thinspace x_n
$$

이 등식이 곧 $\mathrm{ad}\thinspace x$ 의 Jordan–Chevalley 분해다. 즉 $\mathrm{ad}\thinspace x$ 의 반단순 부분은 $\mathrm{ad}\thinspace x_s$ 이고 멱영 부분은 $\mathrm{ad}\thinspace x_n$ 이다[^1].

$x_s$ 가 기저 $v_1,\dots,v_n$ 에서 $\mathrm{diag}(a_1,\dots,a_n)$ 이면 $\mathrm{ad}\thinspace x_s$ 는 행렬 단위 $E_{ij}$ 에 $a_i-a_j$ 를 곱하므로 반단순이다. $\mathrm{ad}\thinspace x_n$ 은 교환하는 두 멱영 사상인 왼쪽 곱과 오른쪽 곱의 차라 멱영이다. 두 사상은 교환하므로 유일성에서 이 분해가 나온다.

## 곱셈꼴

$x$ 가 가역이면 $x_s$ 도 가역이다. $x_u=1+x_s^{-1}x_n$ 으로 두면 다음 두 식이 성립한다.

$$
\begin{gathered}
x=x_sx_u\cr
x_sx_u=x_ux_s
\end{gathered}
$$

$x_u-1$ 이 멱영이므로 $x_u$ 는 고윳값이 모두 $1$ 인 **멱단(unipotent)** 사상이다. 이 곱 분해도 하나뿐이다. 직관 절의 $A$ 는 $A_u=I+E_{12}$ 다.

# 활용

- [행렬 지수](matrix-exponential.md)는 $x_s$ 와 $x_n$ 이 교환하므로 $e^x=e^{x_s}e^{x_n}$ 이다. $e^{x_s}$ 는 고유기저에서 대각성분의 지수이고, $e^{x_n}$ 은 $x_n^k=0$ 이면 $k$ 개 항의 유한합이다.
- [Lie 대수](lie-algebras.md)의 Cartan 판정법을 증명할 때 딸림사상의 분해를 쓴다. 반단순 Lie 대수에서는 같은 분해를 $\mathrm{ad}$ 의 분해로 정의한 추상 Jordan 분해(abstract Jordan decomposition)를 쓰고, [Cartan 부분대수](cartan-subalgebras.md)는 반단순 원소로만 이루어진다.
- [대수군](algebraic-groups.md)에서 원소 $g=g_sg_u$ 의 곱셈꼴 분해가 군 안에서 일어난다. 이것으로 대수군의 원소를 반단순 원소와 멱단 원소로 나누어 다룬다.

[^1]: James E. Humphreys, *Introduction to Lie Algebras and Representation Theory*, Graduate Texts in Mathematics 9, Springer, 1972. 4.2 절이 Jordan–Chevalley 분해와 딸림사상의 분해를 다룬다.

# 연관 문서

## 선수지식

- [Jordan 표준형](jordan-canonical-form.md)

## 더 알아보기

아직 연결한 문서가 없다.

#linear_algebra #algebra
