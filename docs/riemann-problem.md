# Riemann 문제

# 개요

**Riemann 문제(Riemann problem)** 는 1차 쌍곡계의 초기값 문제 가운데 초기자료가 원점에서 한 번 끊기는 두 상수 상태인 것이다. 예로 관 가운데의 막으로 압력이 다른 두 기체를 나눠 두었다가 막을 터뜨리면 충격파와 팽창하는 파가 양쪽으로 퍼진다. Riemann 문제는 해가 $x/t$ 만의 함수임을 써서 이런 파의 배치를 정확히 구하고, 일반 초기값 문제의 수치해법은 격자 칸마다 이 문제를 풀어 쓴다.

# 직관

[Burgers 방정식](burgers-equation.md)에서 두 상수 상태를 잇는 [엔트로피 해](entropy-solutions.md)는 충격파 하나이거나 희박파 하나다. 미지함수가 둘 이상인 연립 방정식에서 해의 모양을 구한다.

$f(u)=Au$ 로 선형인 경우에는 계산이 끝까지 간다. $u\_t+Au\_x=0$ 에서 $A$ 가 서로 다른 [실수](real-numbers.md) [고윳값](eigenvalues.md) $\lambda\_1\lt\dots\lt\lambda\_m$ 과 고유벡터 $r\_1,\dots,r\_m$ 을 가지면, $u$ 를 고유벡터 기저로 적어 $u=\sum\_i v^ir\_i$ 로 두면 성분마다 $v^i\_t+\lambda\_iv^i\_x=0$ 이 되어 $v^i(x,t)=v^i(x-\lambda\_it,0)$ 다. 초기자료가 원점에서 한 번 끊기므로 각 $v^i$ 는 직선 $x=\lambda\_it$ 에서만 끊긴다. $u\_l$ 과 $u\_r$ 의 성분을 $v^i\_l$, $v^i\_r$ 로 적으면, $v^i$ 는 직선 $x=\lambda\_it$ 의 왼쪽에서 $v^i\_l$, 오른쪽에서 $v^i\_r$ 이다. 그러므로 해는 그 $m$ 개 직선이 나눈 $m+1$ 개 부채꼴에서 각각 상수다. $\lambda\_kt\lt x\lt\lambda\_{k+1}t$ 인 부채꼴에서는 처음 $k$ 개 직선의 오른쪽에 있으므로 다음과 같다.

$$
u=\sum\_{i\le k}v^i\_rr\_i+\sum\_{i\gt k}v^i\_lr\_i
$$

이웃한 두 부채꼴은 한 성분만 다르므로 상태 차는 $(v^i\_r-v^i\_l)r\_i$ 로 $r\_i$ 의 배수다.

$f$ 가 비선형이면 이 계산이 막힌다. $A=Df(u)$ 가 자리마다 달라 고유벡터 기저가 하나로 고정되지 않고, 위의 성분 분해를 할 수 없다. 막힌 자리는 기저가 바뀐다는 것뿐이므로 상수계수의 답에서 모양은 가져온다. 파가 $m$ 개 속도 순으로 갈라지고, $i$ 번째 파를 지나며 상태가 $r\_i(u)$ 방향으로 움직인다.

그 모양을 비선형에서 다시 세운다. 왼쪽 상태 $u\_l$ 을 고정하고 $i$ 번째 파 하나로 닿을 수 있는 상태를 모으면 $u\_l$ 을 지나는 곡선이 하나 나온다. 끊김으로 닿는 상태는 Rankine–Hugoniot 등식(Rankine–Hugoniot condition)을 푸는 것이고, 연속으로 메워 닿는 상태는 $r\_i$ 의 적분곡선 위의 것이다.

두 묶음에서 엔트로피 조건을 지키는 쪽만 남겨 이어 붙이면 곡선 $m$ 개가 되고, $u\_l$ 에서 첫 곡선을 따라가고 그 도착점에서 둘째 곡선을 따라가는 식으로 $u\_r$ 에 닿는 길이 해다. 길이 있는지와 하나뿐인지가 남은 문제다.

# 정의

## Riemann 문제

$u$ 가 $m$ 개 성분의 벡터이고 $f$ 가 $\mathbb R^m$ 에서 $\mathbb R^m$ 으로 가는 매끄러운 사상일 때, 다음 초깃값 문제를 Riemann 문제라 한다.

$$
u\_t+\partial\_xf(u)=0,\qquad u(x,0)=\begin{cases}u\_l&x\lt 0\cr u\_r&x\gt 0\end{cases}
$$

Burgers 방정식은 $m=1$, $f(u)=u^2/2$ 인 경우다.

## 쌍곡계

$u\_t+\partial\_xf(u)=0$ 이 **엄격 쌍곡(strictly hyperbolic)** 이라는 것은 모든 $u$ 에서 $Df(u)$ 가 서로 다른 실수 고윳값

$$
\lambda\_1(u)\lt\lambda\_2(u)\lt\dots\lt\lambda\_m(u)
$$

을 갖는다는 뜻이다. $\lambda\_i$ 의 오른쪽 고유벡터를 $r\_i(u)$ 라 쓴다. 직관 절의 상수계수 계 $u\_t+Au\_x=0$ 은 $A$ 의 고윳값이 서로 다른 실수이면 엄격 쌍곡이다.

$i$ 번째 특성장이 **참된 비선형(genuinely nonlinear)** 이라는 것은 모든 $u$ 에서 $\nabla\lambda\_i(u)\cdot r\_i(u)\ne0$ 이라는 뜻이고, **선형 축퇴(linearly degenerate)** 라는 것은 그 값이 항상 $0$ 이라는 뜻이다. Burgers 방정식은 $\lambda\_1(u)=u$, $r\_1=1$ 이므로 $\lambda\_1'\cdot r\_1=1$ 이고 참된 비선형이다. 상수계수 계는 $\lambda\_i$ 가 상수이므로 모든 장이 선형 축퇴다.

## 자기유사 해

$u(x,t)$ 가 Riemann 문제의 해이면 $u\_\varepsilon(x,t)=u(\varepsilon x,\varepsilon t)$ 도 같은 초기자료의 해다. $\varepsilon\gt 0$ 에서 $u\_t$ 와 $\partial\_xf(u)$ 가 둘 다 $\varepsilon$ 배가 되어 방정식이 유지되고, 초기자료는 원점의 좌우만 보므로 $x$ 를 $\varepsilon x$ 로 바꿔도 같다. 그래서 해를 $u(x,t)=U(x/t)$ 꼴로 찾고, 이런 해를 **자기유사 해(self-similar solution)** 라 한다.

$\xi=x/t$ 로 두고 $U$ 가 매끄러운 곳에서 방정식에 넣으면 $u\_t=-\xi U'/t$, $\partial\_xf(u)=Df(U)U'/t$ 이므로 다음이 나온다.

$$
\bigl(Df(U(\xi))-\xi I\bigr)U'(\xi)=0
$$

그래서 $U'=0$ 이어서 $U$ 가 상수이거나, $U'$ 이 고유벡터 $r\_i(U)$ 의 배수이고 $\xi=\lambda\_i(U)$ 다. $U$ 는 구간마다 상수이거나 구간 위에서 이 둘째 방식으로 연속으로 변하는 함수다.

## 파 곡선

$u\_l$ 을 고정한다. **$i$ 번째 Hugoniot 곡선(Hugoniot curve)** $S\_i(u\_l)$ 은 어떤 실수 $s$ 와 함께 Rankine-Hugoniot 등식

$$
f(u)-f(u\_l)=s\thinspace(u-u\_l)
$$

을 만족하고 $s$ 가 $\lambda\_i$ 에 가까운 상태 $u$ 를 모은 것이다. **$i$ 번째 적분곡선(integral curve)** $R\_i(u\_l)$ 은 $u\_l$ 을 지나는 [벡터장](vector-fields.md) $r\_i$ 의 적분곡선이다.

$i$ 번째 장이 참된 비선형이면 두 곡선이 $u\_l$ 에서 2차까지 접하고, 각 곡선의 절반씩을 이어 붙여 $C^2$ 곡선 하나를 만든다. 이것을 **$i$ 번째 Lax 곡선(Lax curve)** 이라 하고, 그 위의 상태는 $u\_l$ 에서 $i$ 번째 파 하나로 닿는 것이다.

## 파의 세 종류

| 파 | 특성장 | 해의 모양 |
| --- | --- | --- |
| 충격파 | 참된 비선형 | 속도 $s$ 로 움직이는 끊김, $\lambda\_i(u\_r)\lt s\lt\lambda\_i(u\_l)$ |
| 희박파 | 참된 비선형 | $\lambda\_i(u\_l)\le x/t\le\lambda\_i(u\_r)$ 에서 연속으로 변하는 부채꼴 |
| 접촉불연속 | 선형 축퇴 | 속도 $s=\lambda\_i$ 로 움직이는 끊김, 양쪽 특성 속도가 같다 |

세 파의 원어는 충격파(shock wave), 희박파(rarefaction wave), 접촉불연속(contact discontinuity)이다. 충격파의 부등식을 **Lax 엔트로피 조건(Lax entropy condition)** 이라 한다. 스칼라 볼록 $f$ 에서 이 조건은 $u\_l\gt u\_r$ 과 동치다.

Burgers 방정식에서 $u\_l=1$, $u\_r=0$ 이면 속도 $s=(0-\tfrac12)/(0-1)=\tfrac12$ 인 충격파이고 $\lambda(u\_r)=0\lt\tfrac12\lt 1=\lambda(u\_l)$ 이다. $u\_l=0$, $u\_r=1$ 이면 $0\le x/t\le 1$ 에서 $U(x/t)=x/t$ 인 희박파다.

# 성질

## Lax 의 존재 정리

계가 엄격 쌍곡이고 각 특성장이 참된 비선형이거나 선형 축퇴이면, $\lvert u\_r-u\_l\rvert$ 이 충분히 작을 때 Riemann 문제의 해가 하나 있다. 그 해는 속도 순으로 놓인 $m$ 개 파와 $m+1$ 개 상수 상태로 이루어진다.[^1]

증명의 요지. 중간 상태 $u\_l=w\_0,w\_1,\dots,w\_m=u\_r$ 을 미지수로 두고 $w\_i$ 가 $w\_{i-1}$ 의 $i$ 번째 Lax 곡선 위에 있을 것을 요구한다. 파 세기 $\sigma\_1,\dots,\sigma\_m$ 으로 매개하면 $w\_m$ 이 $\sigma$ 의 $C^2$ 함수이고, $\sigma=0$ 에서 그 Jacobi [행렬](matrices.md)이 고유벡터를 열로 갖는 행렬 $\lbrack r\_1\thinspace\cdots\thinspace r\_m\rbrack$ 이다. 고윳값이 서로 달라 고유벡터가 독립이므로 행렬이 가역이고, [역함수 정리](inverse-function-theorem.md)가 $u\_r$ 근방에서 $\sigma$ 를 유일하게 준다.

$\lvert u\_r-u\_l\rvert$ 이 크면 Lax 곡선이 상태공간을 벗어나거나 여러 번 만날 수 있어 이 논법이 닿지 않는다.

## 파 세기와 특성 속도의 순서

해의 부채꼴은 $x/t$ 의 오름차순으로 $1$ 번째 파부터 $m$ 번째 파까지 놓인다. 파 세기가 작으면 $i$ 번째 파가 차지하는 $x/t$ 구간이 $\lambda\_i(u\_l)$ 근방에 들어가고, 고윳값이 서로 떨어져 있으므로 구간들이 겹치지 않는다.

파 세기가 커지면 구간이 겹칠 수 있고, 그때는 파가 서로 작용해 해가 자기유사가 아니게 된다. 큰 자료의 Riemann 문제에서 해의 존재는 계마다 따로 보인다.

## 스칼라 경우의 일반해

$m=1$ 이고 $f$ 가 볼록이면 $\lvert u\_r-u\_l\rvert$ 에 제한이 없다. $u\_l\gt u\_r$ 이면 속도 $s=\dfrac{f(u\_r)-f(u\_l)}{u\_r-u\_l}$ 의 충격파 하나이고, $u\_l\lt u\_r$ 이면

$$
U(\xi)=\begin{cases}u\_l&\xi\le f'(u\_l)\cr (f')^{-1}(\xi)&f'(u\_l)\lt \xi\lt f'(u\_r)\cr u\_r&\xi\ge f'(u\_r)\end{cases}
$$

인 희박파 하나다. 가운데 식은 자기유사 해 절의 식이 $m=1$ 에서 $f'(U)=\xi$ 가 된 것을 $U$ 에 대해 푼 것이고, $f$ 가 볼록이라 $f'$ 이 증가해 역함수가 있다. $f$ 가 볼록이 아니면 $f$ 의 볼록 포락선(convex envelope)을 취해 충격파와 희박파가 번갈아 놓인 복합파가 나온다.

# 활용

- [Godunov 방법](godunov-method.md). 격자를 셀로 나누고 셀마다 평균값을 상수로 두면, 이웃한 두 셀 사이가 Riemann 문제다. 그 해의 셀 경계 위 값으로 수치 흐름을 정하고 한 단계 전진한다. 근사 Riemann 해법(Roe 의 선형화, HLL(Harten-Lax-van Leer) 흐름)은 Lax 곡선 대신 선형화한 계의 고유분해를 쓴다.
- 기체역학의 파 구조. 1차원 [Euler 방정식](euler-equations-fluid.md)은 $m=3$ 이고, 바깥 두 장이 참된 비선형이며 가운데 장이 선형 축퇴다. 충격관(shock tube) 문제의 해가 $x/t$ 의 오름차순으로 희박파, 접촉불연속, 충격파 셋으로 나오는 것이 이 분류의 결과다.
- 보존법칙의 해의 존재 증명. 일반 초기자료의 해를 조각마다 상수인 함수로 근사하면 각 끊김이 Riemann 문제이고, 그 해들을 이어 붙여 근사해를 만든다. 파 세기의 전변동(total variation)을 추적해 극한이 존재함을 보이는 것이 Glimm 체계(Glimm scheme)다.[^2]

[^1]: P. D. Lax, *Hyperbolic systems of conservation laws II*, Comm. Pure Appl. Math. **10** (1957), 537–566.

[^2]: J. Glimm, *Solutions in the large for nonlinear hyperbolic systems of equations*, Comm. Pure Appl. Math. **18** (1965), 697–715. 파 곡선, 근사 Riemann 해법, 충격관 문제의 서술은 Randall J. LeVeque, *Finite Volume Methods for Hyperbolic Problems*, Cambridge University Press, 2002, 3 장과 13 장과 14 장을 따른다.

# 연관 문서

## 선수지식

- [엔트로피 해](entropy-solutions.md)

## 더 알아보기

- [Godunov 방법](godunov-method.md)

#analysis #linear_algebra #algorithms
