# Landau–Kolmogorov 부등식

# 개요

**Landau–Kolmogorov 부등식(Landau–Kolmogorov inequality)** 은 함수와 그 고계 도함수의 크기를 알 때, 중간 차수 도함수의 크기를 두 크기의 기하평균 꼴로 막는 부등식이다. 자동차의 위치가 출발점에서 $100$ m 안에 머물고 가속도의 크기가 $2\thinspace\mathrm{m/s^2}$ 이하라는 것만 알 때, 속력이 얼마까지 될 수 있는지 묻는다. 빠르게 달리면 제동하기 전에 $100$ m 를 벗어나므로 속력에 상한이 생기고, 이 부등식은 그 상한을 $\sqrt 2\cdot\sqrt{100\cdot 2}=20\thinspace\mathrm{m/s}$ 로 준다.

# 직관

실수 전체에서 정의된 함수 $f$ 가 $\lvert f\rvert\le M_0$, $\lvert f''\rvert\le M_2$ 를 만족한다. 어느 점 $x$ 에서 기울기 $f'(x)$ 가 크면, 가속도가 그 기울기를 금방 줄이지 못하므로 $f$ 가 멀리 간다. 그러면 $\lvert f\rvert\le M_0$ 가 깨진다.

이것을 [Taylor 정리](taylor-theorem.md)로 적는다. $h\gt 0$ 에 대해 $x$ 에서 $h$ 만큼 앞뒤로 간 값은 다음과 같다. $\xi_1,\xi_2$ 는 $x$ 와 $x\pm h$ 사이의 점이다.

$$
\begin{aligned}
f(x+h)&=f(x)+hf'(x)+\frac{h^2}2f''(\xi_1),\cr
f(x-h)&=f(x)-hf'(x)+\frac{h^2}2f''(\xi_2)
\end{aligned}
$$

두 식을 빼면 다음이 나온다.

$$
2hf'(x)=f(x+h)-f(x-h)-\frac{h^2}2\bigl(f''(\xi_1)-f''(\xi_2)\bigr)
$$

$\lvert f(x\pm h)\rvert\le M_0$ 이고 $\lvert f''(\xi_1)-f''(\xi_2)\rvert\le 2M_2$ 이므로, 크기를 어림하면 다음이 나온다.

$$
\lvert f'(x)\rvert\le\frac{M_0}h+\frac{h}2M_2
$$

$h$ 가 작으면 첫 항이, 크면 둘째 항이 커진다. 두 항의 곱이 $h$ 와 무관한 $M_0M_2/2$ 이므로 두 항이 같아지는 $h=\sqrt{2M_0/M_2}$ 에서 합이 가장 작고, 그 값이 $2\sqrt{M_0M_2/2}=\sqrt 2\sqrt{M_0M_2}$ 다.

# 정의

$I$ 를 실수 전체 $\mathbb R$ 이나 반직선 $(0,\infty)$ 라 하고, $\Vert g\Vert=\sup_{x\in I}\lvert g(x)\rvert$ 로 둔다. $f$ 가 $n$ 번 미분 가능하고 $f$ 와 $f^{(n)}$ 이 유계이면, $0\lt k\lt n$ 에 대해 다음이 성립한다[^1].

$$
\Vert f^{(k)}\Vert\le C(n,k)\thinspace\Vert f\Vert^{1-k/n}\Vert f^{(n)}\Vert^{k/n}
$$

$C(n,k)$ 는 $I$ 와 $n$, $k$ 에만 달린 상수이고, 이 부등식이 모든 $f$ 에서 성립하는 가장 작은 값을 쓴다. 이 꼴의 부등식을 **Landau–Kolmogorov 부등식** 이라 한다. 지수 $1-k/n$ 과 $k/n$ 은 $f(x)$ 를 $f(\lambda x)$ 로 바꾸어도 양변이 같은 배수만큼 변하도록 정해진다.

- $n=2$, $k=1$, $I=(0,\infty)$ 이면 $C=2$ 다. 이것을 Landau 의 부등식이라 한다[^1].
- $n=2$, $k=1$, $I=\mathbb R$ 이면 $C=\sqrt 2$ 다. 이것을 Hadamard 의 부등식이라 한다[^1].

예. $I=\mathbb R$ 에서 $f(x)=\sin x$ 이면 $\Vert f\Vert=\Vert f'\Vert=\Vert f''\Vert=1$ 이고 $1\le\sqrt 2$ 다. 개요의 자동차는 $M_0=100$, $M_2=2$ 이므로 속력이 $\sqrt 2\sqrt{200}=20$ 이하다.

# 성질

## 반직선의 상수 2

반직선에서는 $x$ 의 왼쪽으로 갈 수 없을 때가 있으므로 앞으로만 간다. 직관 절의 첫 식에서 $hf'(x)=f(x+h)-f(x)-\frac{h^2}2f''(\xi_1)$ 이고, 다음이 나온다.

$$
\lvert f'(x)\rvert\le\frac{2M_0}h+\frac{h}2M_2
$$

두 항이 같아지는 $h=2\sqrt{M_0/M_2}$ 에서 오른쪽이 $2\sqrt{M_0M_2}$ 다. 이 어림은 직관 절과 같은 방법이고, 상수 $2$ 는 더 줄일 수 없다[^1].

## Kolmogorov 의 상수

$I=\mathbb R$ 에서는 모든 $n$, $k$ 에 대해 가장 작은 상수가 알려져 있다[^1].

$$
C(n,k)=a_{n-k}\thinspace a_n^{-1+k/n},\qquad a_n=\frac4\pi\sum_{j=0}^{\infty}\Bigl(\frac{(-1)^j}{2j+1}\Bigr)^{n+1}
$$

$a_n$ 은 $a_0=\frac4\pi\cdot\frac\pi4=1$, $a_1=\frac4\pi\cdot\frac{\pi^2}8=\frac\pi2$, $a_2=\frac4\pi\cdot\frac{\pi^3}{32}=\frac{\pi^2}8$ 로 시작한다. 그러면 Hadamard 의 경우가 다시 나온다.

$$
C(2,1)=a_1a_2^{-1/2}=\frac\pi2\cdot\frac{2\sqrt2}\pi=\sqrt2
$$

반직선 $(0,\infty)$ 에서는 일반 $n$, $k$ 의 상수에 닫힌 식이 알려져 있지 않고, $C(3,1)=(243/8)^{1/3}$, $C(3,2)=24^{1/3}$ 같은 값이 계산되어 있다[^1].

## 제곱 적분 노름

$\Vert g\Vert$ 를 $\bigl(\int_{\mathbb R}\lvert g\rvert^2\bigr)^{1/2}$ 로 바꾸면 모든 $0\lt k\lt n$ 에서 상수 $1$ 로 성립한다[^1]. $n=2$, $k=1$ 이고 $ff'$ 이 무한에서 $0$ 으로 가면 부분적분으로 $\int(f')^2=-\int ff''$ 이고, [Cauchy–Schwarz 부등식](cauchy-schwarz.md)으로 오른쪽이 $\Vert f\Vert\thinspace\Vert f''\Vert$ 이하다.

# 활용

- 도함수의 보간. 함수와 고계 도함수가 유계이면 중간 도함수도 유계라는 것을 보이는 데 쓰이고, 이 꼴의 부등식이 [Sobolev 공간](sobolev-spaces.md)에서 중간 차수 노름을 양 끝 노름으로 막는 보간 부등식과 같은 꼴이다.
- 수치 미분의 간격. 직관 절에서 $h$ 를 고른 방식은, 함숫값의 오차가 $M_0$ 이하이고 이계도함수가 $M_2$ 이하일 때 중심 차분 $(f(x+h)-f(x-h))/2h$ 의 간격을 고르는 계산과 같다.

[^1]: Wolfram MathWorld, "Landau-Kolmogorov Constants", https://mathworld.wolfram.com/Landau-KolmogorovConstants.html

# 연관 문서

## 선수지식

- [Taylor 정리](taylor-theorem.md)

## 더 알아보기

아직 연결한 문서가 없다.

#analysis #theorem
