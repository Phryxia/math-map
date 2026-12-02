# Filippov 해

# 개요

**Filippov 해(Filippov solution)** 는 우변이 불연속인 미분방정식에서, 불연속점의 우변을 그 근방의 값들을 볼록 결합한 집합으로 바꾸어 정한 해다. 수레를 원점 쪽으로 일정한 힘으로 미는 되먹임 $x'=-\mathrm{sign}(x)$ 는 수레를 원점에 세워야 하는데, 원점에서 우변의 값을 무엇으로 정하든 보통의 해는 원점에 머물지 못한다. 이 해의 개념은 원점의 우변을 구간 $\lbrack -1,1\rbrack$ 로 바꾸어, 그 안에 든 $0$ 으로 수레가 원점에 머무는 움직임을 해로 받아들인다.

# 직관

$x'=-\mathrm{sign}(x)$, $x(0)=1$ 을 푼다. $x\gt 0$ 인 동안 $x'=-1$ 이므로 $x=1-t$ 이고, 시각 $1$ 에 $x=0$ 이 된다.

$\mathrm{sign}(0)=1$ 로 정하면 원점에서 $x'=-1$ 이라 $x$ 는 음수로 가야 하는데, 음수에서는 $x'=+1$ 이라 다시 원점으로 온다. 원점에 머물면 $x'=0$ 인데 우변은 $-1$ 이다. 어느 쪽도 방정식을 만족하지 않으므로 시각 $1$ 이후의 해가 없다. $\mathrm{sign}(0)$ 을 어떤 값으로 정해도 $0$ 이 아니면 같은 일이 일어난다.

해의 존재가 한 점에서 정한 값 하나에 따라 갈린다. 그래서 원점에서는 원점 근방에서 우변이 갖는 값 $-1$ 과 $+1$ 의 볼록 결합 전체 $\lbrack -1,1\rbrack$ 를 우변으로 쓴다. 조건 $x'\in\lbrack -1,1\rbrack$ 은 $x'=0$ 을 허용하므로, 시각 $1$ 이후 $x\equiv 0$ 이 해가 된다.

# 정의

## Filippov 집합값 사상

$f:\mathbb R^n\to\mathbb R^n$ 가 가측이고 국소적으로 본질적 유계라 하자. 점 $x$ 의 **Filippov 집합값 사상(Filippov set-valued map)** 은 다음이다.

$$
F\lbrack f\rbrack(x)=\bigcap\_{\delta\gt 0}\ \bigcap\_{\mu(N)=0}\overline{\mathrm{co}}\thinspace f\bigl(B(x,\delta)\setminus N\bigr)
$$

$B(x,\delta)$ 는 반지름 $\delta$ 의 열린 공, $\mu$ 는 [측도](measure.md) 가운데 Lebesgue 측도(Lebesgue measure), $\overline{\mathrm{co}}$ 는 닫힌 볼록 껍질이다. 측도 $0$ 인 집합 $N$ 을 빼는 것은 한 점이나 곡면 위의 값을 무시하기 위해서다. $f$ 가 $x$ 에서 연속이면 $F\lbrack f\rbrack(x)=\lbrace f(x)\rbrace$ 다.

직관 절의 $f(x)=-\mathrm{sign}(x)$ 는 $F\lbrack f\rbrack(0)=\lbrack -1,1\rbrack$ 이고, $x\ne 0$ 에서는 $\lbrace -\mathrm{sign}(x)\rbrace$ 다.

## Filippov 해

구간 $I$ 에서 절대연속인 함수 $x:I\to\mathbb R^n$ 가 거의 모든 $t\in I$ 에서 다음을 만족하면 $x'=f(x)$ 의 **Filippov 해** 라 한다.

$$
x'(t)\in F\lbrack f\rbrack\bigl(x(t)\bigr)
$$

이처럼 도함수가 집합에 들어가는 조건을 **미분 포함식(differential inclusion)** 이라 한다. 직관 절에서 $t\le 1$ 에 $x=1-t$, $t\ge 1$ 에 $x=0$ 인 함수가 Filippov 해다.

# 성질

## 존재

$f$ 가 가측이고 국소적으로 본질적 유계이면 모든 초깃값에서 Filippov 해가 국소적으로 존재한다[^1].

증명의 요지. $F\lbrack f\rbrack(x)$ 는 공집합이 아닌 콤팩트 볼록집합이고, $x$ 에 대해 위반연속(upper semicontinuous)이다. 곧 $y$ 가 $x$ 에 가까우면 $F\lbrack f\rbrack(y)$ 는 $F\lbrack f\rbrack(x)$ 의 작은 근방에 든다. [Peano 존재정리](peano-existence-theorem.md)처럼 기울기를 $F\lbrack f\rbrack$ 에서 고른 Euler 꺾은선을 그리고 [Arzelà–Ascoli 정리](arzela-ascoli.md)로 수렴하는 부분열을 잡는다. 극한의 도함수가 $F\lbrack f\rbrack$ 에 드는 것은 값이 볼록이고 위반연속이라는 데서 나온다.

## 곡면 위의 미끄럼

곡면 $s(x)=0$ 의 양쪽에서 $f$ 가 연속 함수 $f^+$ ($s\gt 0$ 쪽)와 $f^-$ ($s\lt 0$ 쪽)로 주어지고, 곡면 위에서 두 벡터가 모두 곡면을 향한다고 하자. 곧 $\nabla s\cdot f^+\lt 0\lt\nabla s\cdot f^-$ 다. 그러면 Filippov 해는 곡면에 닿은 뒤 곡면 위에 머물고, 다음 속도로 움직인다.

$$
x'=\alpha f^++(1-\alpha)f^-,\qquad\alpha=\frac{\nabla s\cdot f^-}{\nabla s\cdot f^--\nabla s\cdot f^+}
$$

$\alpha$ 는 볼록 결합이 곡면에 접하도록, 곧 $\nabla s\cdot x'=0$ 이 되도록 고른 값이다.

평면에서 $s=x_2$, 위쪽 $f^+=(2,-1)$, 아래쪽 $f^-=(0,3)$ 이면 $\alpha=3/(3+1)=3/4$ 이고 미끄럼 속도는 다음과 같다.

$$
\tfrac34(2,-1)+\tfrac14(0,3)=(1.5,\thinspace 0)
$$

곡면 위에서 $f$ 의 값을 무엇으로 정하든 이 속도는 바뀌지 않는다.

## 유일성

Filippov 해는 하나가 아닐 수 있다. $x'=\mathrm{sign}(x)$, $x(0)=0$ 에서는 $x=t$, $x=-t$, $x\equiv 0$ 이 모두 Filippov 해다. 양쪽 벡터가 원점에서 멀어지는 쪽을 가리키므로 해가 원점에서 어느 쪽으로든 떠날 수 있다.

상수 $L$ 이 있어 거의 모든 $x,y$ 에서 $(f(x)-f(y))\cdot(x-y)\le L\lvert x-y\rvert^2$ 이면 Filippov 해는 유일하다[^1]. 이 조건을 한쪽 Lipschitz 조건(one-sided Lipschitz condition)이라 한다. $f(x)=-\mathrm{sign}(x)$ 는 $L=0$ 으로 이 조건을 만족하고, $f(x)=\mathrm{sign}(x)$ 는 만족하지 않는다.

증명의 요지. 두 해 $x,y$ 에 대해 $\frac{d}{dt}\lvert x-y\rvert^2\le 2L\lvert x-y\rvert^2$ 이고, [Grönwall 부등식](gronwall-inequality.md)으로 처음에 같으면 계속 같다.

## 비매끄러운 Lyapunov 함수

[Lyapunov 안정성](lyapunov-stability.md)의 판정은 $V$ 의 기울기와 우변의 내적을 쓰는데, 불연속인 계에서는 $\lvert x\rvert$ 처럼 미분할 수 없는 점이 있는 $V$ 가 자주 필요하다. 그런 점에서는 기울기 대신 [Clarke 준미분](clarke-subdifferential.md) $\partial V(x)$ 를 쓴다.

$V$ 가 국소 Lipschitz 이고 Clarke 의 뜻으로 정칙(regular)이라 하자. 볼록함수는 정칙이다. 그러면 Filippov 해 $x(t)$ 에 대해 $V(x(t))$ 는 절대연속이고, 거의 모든 $t$ 에서 다음이 성립한다[^2].

$$
\frac{d}{dt}V\bigl(x(t)\bigr)\in\bigcap\_{\xi\in\partial V(x(t))}\xi^{\mathsf T}F\lbrack f\rbrack\bigl(x(t)\bigr)
$$

$V$ 가 원점에서 $0$ 이고 원점 밖에서 양수이며, 원점 밖에서 우변의 집합의 원소가 모두 음수이면 원점은 점근 안정이다.

직관 절의 $x'=-\mathrm{sign}(x)$ 에 $V(x)=\lvert x\rvert$ 를 쓴다. $x\ne 0$ 에서 우변의 집합은 $\lbrace -1\rbrace$ 이다. $x=0$ 에서는 $\partial V(0)=\lbrack -1,1\rbrack$ 이고 $\xi$ 마다 $\xi\lbrack -1,1\rbrack=\lbrack -\lvert\xi\rvert,\lvert\xi\rvert\rbrack$ 이라 교집합이 $\lbrace 0\rbrace$ 이다. 그래서 $V$ 는 단위 시간마다 $1$ 씩 줄다가 시각 $V(x(0))$ 에 $0$ 이 되고 그 뒤로 $0$ 에 머문다.

# 활용

- [미끄럼 모드 제어](sliding-mode-control.md). 부호 입력을 쓴 폐루프의 해를 Filippov 해로 정하고, 곡면 위의 미끄럼 속도가 등가 입력을 넣은 계의 속도와 같다는 것을 위의 볼록 결합 공식으로 확인한다.
- Coulomb 마찰. 마찰력이 속도의 부호로 정해지는 역학계에서 물체가 멈춰 붙어 있는 구간을 속도 $0$ 의 Filippov 해로 다룬다.
- 조각별 매끄러운 계. 전력 변환기의 스위치 모형과 유전자 조절 망의 계단 함수 모형처럼 영역마다 다른 식을 따르는 계의 경계 위 움직임을 정한다.
- [Kakutani 고정점 정리](kakutani-fixed-point.md). 미분 포함식의 주기해와 평형점의 존재를 집합값 사상의 고정점으로 얻는다.

[^1]: A. F. Filippov, *Differential Equations with Discontinuous Righthand Sides*, Kluwer (1988), 2 장.
[^2]: D. Shevitz, B. Paden, "Lyapunov stability theory of nonsmooth systems", *IEEE Transactions on Automatic Control* 39 (1994), 1910–1914.

# 연관 문서

## 선수지식

- [Peano 존재정리](peano-existence-theorem.md)

## 더 알아보기

아직 연결한 문서가 없다.

#analysis #optimization
