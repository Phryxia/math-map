# Weierstrass 함수

# 개요

**Weierstrass 함수(Weierstrass function)** 는 모든 점에서 연속이지만 어느 점에서도 미분 가능하지 않은 함수의 첫 예다. 절댓값 함수 $\vert x\vert$ 는 $0$ 에서 꺾여 미분 가능하지 않지만 꺾인 점은 하나뿐이다. 연속함수가 꺾이는 점을 모든 곳에 가질 수 있는지 물으면, 진폭은 빠르게 줄고 진동수는 더 빠르게 늘어나는 코사인 곡선을 끝없이 더해 그런 함수를 만들 수 있다.

# 직관

$\cos(\pi x)$ 에 진폭을 절반으로, 진동수를 세 배로 바꾼 코사인을 차례로 더한다.

$$
\cos(\pi x)+\frac12\cos(3\pi x)+\frac14\cos(9\pi x)+\frac18\cos(27\pi x)+\cdots
$$

$n$ 번째 항의 진폭은 $1/2^n$ 이므로 진폭을 모두 더해도 $2$ 이고, 합은 모든 $x$ 에서 유한한 값으로 정해진다. 항을 하나 더할 때마다 함숫값은 $1/2^n$ 이하로만 바뀐다.

기울기는 반대로 움직인다. $n$ 번째 항 $\cos(3^n\pi x)/2^n$ 의 도함수는 크기가 최대 $\pi(3/2)^n$ 이고, 이 값은 $\pi, 1.5\pi, 2.25\pi, 3.375\pi,\dots$ 로 커진다. 항을 더할수록 곡선에는 더 작고 더 가파른 주름이 생기고, 어느 점을 확대해도 다음 항의 주름이 나타나 접선의 기울기가 하나로 정해지지 않는다.

# 정의

$0\lt a\lt 1$ 과 $b\gt 1$ 에 대해 Weierstrass 함수는 다음 함수다.

$$
W(x)=\sum_{n=0}^{\infty}a^n\cos(b^n\pi x)
$$

직관 절의 함수는 $a=1/2$, $b=3$ 인 경우다. Weierstrass 가 처음 증명한 판본은 $b$ 가 홀수인 자연수이고 다음 조건을 만족하는 경우다[^1].

$$
ab\gt 1+\frac{3\pi}{2}
$$

$a=1/2$ 이면 $b=13$ 부터 이 조건을 만족한다. 조건 $ab\gt 1$ 은 직관 절에서 $n$ 번째 항의 기울기 $\pi(ab)^n$ 이 커지는 조건이다.

# 성질

## 연속성

$\vert a^n\cos(b^n\pi x)\vert\le a^n$ 이고 $\sum a^n$ 은 [기하급수](geometric-series.md)로 수렴한다. [균등수렴](uniform-convergence.md)의 Weierstrass M 판정법(Weierstrass M-test)에 따라 급수는 실직선 전체에서 균등수렴하고, 연속함수인 부분합의 균등극한이므로 $W$ 는 연속이다.

## 미분 불가능성

$b$ 가 홀수이고 $ab\gt 1+3\pi/2$ 이면 $W$ 는 어느 점에서도 [미분](derivative.md) 가능하지 않다[^1].

증명의 요지. 점 $x$ 와 자연수 $m$ 을 고정한다. $b^mx$ 에 가장 가까운 정수를 $\alpha_m$ 으로, $\delta_m=b^mx-\alpha_m$ 으로 두면 $\vert\delta_m\vert\le 1/2$ 이다. $y_m=(\alpha_m-1)/b^m$ 으로 두면 $x-y_m=(1+\delta_m)/b^m$ 이라 $y_m\lt x$ 이고 $x-y_m\le 3/(2b^m)$ 이다. 차분몫 $(W(y_m)-W(x))/(y_m-x)$ 를 $n\lt m$ 인 항과 $n\ge m$ 인 항으로 나눈다.

$n\lt m$ 인 항은 [평균값 정리](mean-value-theorem.md)에 따라 분자가 $a^n\cdot b^n\pi\vert x-y_m\vert$ 이하라 차분몫에서 각각 $\pi(ab)^n$ 이하다. 등비수열의 합으로 합의 절댓값이 다음 값보다 작다.

$$
\pi\sum_{n=0}^{m-1}(ab)^n\lt\frac{\pi(ab)^m}{ab-1}
$$

$n\ge m$ 이면 $b^n\pi y_m=b^{n-m}\pi(\alpha_m-1)$ 이고 $b^{n-m}$ 이 홀수이므로 $\cos(b^n\pi y_m)=(-1)^{\alpha_m-1}$ 이다. 또 $b^n\pi x=b^{n-m}\pi\alpha_m+b^{n-m}\pi\delta_m$ 이고 앞쪽 각의 사인이 $0$ 이라, 덧셈정리에서 $\cos(b^n\pi x)=(-1)^{\alpha_m}\cos(b^{n-m}\pi\delta_m)$ 이다. 따라서 $n$ 번째 항의 분자는 $(-1)^{\alpha_m-1}a^n(1+\cos(b^{n-m}\pi\delta_m))$ 이고, 괄호가 $0$ 이상이라 이 항들은 부호가 모두 같다. $\vert\delta_m\vert\le 1/2$ 이라 $\cos(\pi\delta_m)\ge 0$ 이고, $n=m$ 인 항에서 $1+\cos(\pi\delta_m)\ge 1$ 이다. 그래서 이 항들의 합은 절댓값이 $a^m/(x-y_m)\ge\frac23(ab)^m$ 이상이다.

두 부분을 합치면 차분몫의 절댓값은 $(ab)^m(2/3-\pi/(ab-1))$ 이상이고, 조건 $ab\gt 1+3\pi/2$ 에 따라 괄호 안이 양수라 $m\to\infty$ 에서 무한대로 간다. 오른쪽 점 $z_m=(\alpha_m+1)/b^m$ 으로 같은 계산을 하면 부호가 반대인 차분몫이 나온다. 왼쪽과 오른쪽의 차분몫이 부호가 반대이면서 크기가 무한대로 가므로 $W$ 는 $x$ 에서 미분 가능하지 않다.

Hardy 는 $b$ 가 정수가 아니어도 $ab\ge 1$ 이면 $W$ 가 어느 점에서도 미분 가능하지 않음을 증명했다[^2]. 직관 절의 $a=1/2$, $b=3$ 도 여기에 든다. $ab\lt 1$ 이면 도함수의 급수 $-\pi\sum(ab)^n\sin(b^n\pi x)$ 가 균등수렴하므로 $W$ 는 미분 가능하다.

## Hölder 연속성

$ab\gt 1$ 이면 $\alpha=\ln(1/a)/\ln b$ 로 두었을 때 $0\lt\alpha\lt 1$ 이다. $ab\gt 1$ 은 $\ln(1/a)\lt\ln b$ 와 같기 때문이다. 이때 상수 $C$ 가 있어 모든 $x,y$ 에서 다음이 성립한다.

$$
\vert W(x)-W(y)\vert\le C\vert x-y\vert^{\alpha}
$$

증명의 요지. $\vert x-y\vert$ 가 $b^{-N}$ 근처가 되도록 $N$ 을 잡는다. $n\lt N$ 인 항은 평균값 정리로 합이 $(ab)^N\vert x-y\vert$ 의 상수배 이하이고, $n\ge N$ 인 항은 각각 $2a^n$ 이하라 합이 $a^N$ 의 상수배 이하다. $\alpha$ 의 정의에서 $b^{-\alpha}=a$ 이므로 $a^N=(b^{-N})^{\alpha}$ 이다. $b^{-N}\approx\vert x-y\vert$ 이면 앞의 값 $(ab)^N\vert x-y\vert$ 도 $a^Nb^Nb^{-N}=a^N$ 정도라, 두 값이 모두 $a^N\approx\vert x-y\vert^{\alpha}$ 정도다.

직관 절의 함수에서는 $\alpha=\ln 2/\ln 3\approx 0.63$ 이다. 이런 부등식을 만족하는 함수의 모임이 [Hölder 공간](holder-spaces.md)이다.

## 그래프의 차원

$ab\gt 1$ 이면 $W$ 의 그래프의 상자 차원(box-counting dimension)은 다음 값이다[^3].

$$
D=2+\frac{\ln a}{\ln b}=2-\alpha
$$

직관 절의 함수에서는 $D=2-0.63=1.37$ 이다. $b$ 가 정수이면 그래프의 [Hausdorff 차원](hausdorff-dimension.md)도 이 값과 같다는 것을 Shen 이 2018 년에 증명했다[^4].

## 미분 불가능한 함수의 흔함

[Baire 범주 정리](baire-category.md)에 따라 $C(\lbrack 0,1\rbrack)$ 에서 어느 점에서도 미분 가능하지 않은 함수 전체는 제1범주 집합의 여집합이다. Weierstrass 함수는 그 모임에서 식으로 적을 수 있는 한 원소다.

# 활용

- 연속과 미분의 관계. [연속함수](continuity.md)는 미분 가능한 점이 하나도 없을 수 있으므로, 미분 가능성은 연속성에 붙는 추가 조건이다.
- 항별 미분의 실패. 부분합은 모두 매끄럽고 균등수렴하지만 극한은 미분 가능하지 않다. 균등수렴이 도함수의 수렴을 보장하지 않는다는 것의 극단적인 예다.
- [Brown 운동](brownian-motion.md). Brown 운동의 경로는 거의 확실히 어디서도 미분 가능하지 않고, 지수가 $1/2$ 보다 작은 Hölder 조건을 만족한다. Weierstrass 함수는 같은 성질을 확률 없이 가진다.
- 프랙탈 곡선. 그래프의 일부를 가로로 $1/b$ 배, 세로로 $a$ 배 줄이면 다시 비슷한 그래프가 나오므로, 차원이 $1$ 보다 큰 곡선의 표준 예로 쓰인다.

[^1]: K. Weierstrass, 1872 년 7 월 18 일 Berlin 학술원 강연. P. du Bois-Reymond, "Versuch einer Classification der willkürlichen Functionen reeller Argumente nach ihren Aenderungen in den kleinsten Intervallen", Journal für die reine und angewandte Mathematik 79 (1875), 21–37 에 처음 실렸다.
[^2]: G. H. Hardy, "Weierstrass's non-differentiable function", Transactions of the American Mathematical Society 17 (1916), 301–325.
[^3]: J. L. Kaplan, J. Mallet-Paret, J. A. Yorke, "The Lyapunov dimension of a nowhere differentiable attracting torus", Ergodic Theory and Dynamical Systems 4 (1984), 261–281.
[^4]: W. Shen, "Hausdorff dimension of the graphs of the classical Weierstrass functions", Mathematische Zeitschrift 289 (2018), 223–266.

# 연관 문서

## 선수지식

- [미분](derivative.md)
- [균등수렴](uniform-convergence.md)

## 더 알아보기

- [Takagi 함수](takagi-function.md)
- [Riemann 의 미분 불가능 함수](riemann-nondifferentiable-function.md)

#analysis #measure_theory
