# Leibniz 의 π 공식

# 개요

**Leibniz 의 π 공식(Leibniz formula for π)** 은 홀수의 역수에 부호를 번갈아 붙여 더하면 $\pi/4$ 가 된다는 등식이다. 원주율 $\pi$ 는 원의 둘레나 넓이로 정의되므로, 정의만으로는 그 값을 자릿수로 적을 방법이 바로 나오지 않는다. 이 공식은 $\pi$ 를 정수만으로 된 급수의 합으로 쓴다.

$$
1-\frac13+\frac15-\frac17+\frac19-\cdots=\frac{\pi}{4}
$$

공식은 아크탄젠트의 [멱급수](power-series.md)에 $x=1$ 을 넣어 얻는다.

# 직관

[삼각함수](trigonometric-functions.md)에서 $\tan(\pi/4)=1$ 이므로 $\arctan 1=\pi/4$ 다. 그러니 $\arctan x$ 를 $x$ 의 급수로 쓸 수 있으면 $x=1$ 에서 $\pi/4$ 가 나온다.

$\arctan$ 의 도함수는 $1/(1+t^2)$ 이고, 이것은 공비가 $-t^2$ 인 기하급수의 합이다.

$$
\frac{1}{1+t^2}=1-t^2+t^4-t^6+\cdots
$$

양변을 $0$ 부터 $x$ 까지 적분하면 다음이 나온다.

$$
\arctan x=x-\frac{x^3}{3}+\frac{x^5}{5}-\frac{x^7}{7}+\cdots
$$

$x=1$ 을 넣으면 공식이 된다. 부분합은 $1$, $0.667$, $0.867$, $0.724$, $0.835$ 로 $\pi/4\approx 0.785$ 의 위아래를 오가며 다가간다.

# 정의

Leibniz 의 π 공식은 다음 등식이다[^1].

$$
\sum_{k=0}^{\infty}\frac{(-1)^k}{2k+1}=\frac{\pi}{4}
$$

같은 급수를 14 세기 인도의 Mādhava 가, 아크탄젠트 급수를 1671 년에 Gregory 가, 이 등식을 1674 년에 Leibniz 가 얻었다. 그래서 Mādhava–Leibniz 급수(Madhava–Leibniz series)라고도 부른다.

# 성질

## 증명

기하급수의 합을 $n$ 항에서 끊고 나머지를 정확히 적는다.

$$
\frac{1}{1+t^2}=\sum_{k=0}^{n-1}(-1)^kt^{2k}+\frac{(-1)^nt^{2n}}{1+t^2}
$$

양변을 $0$ 부터 $1$ 까지 적분한다. 좌변은 $\arctan 1=\pi/4$ 이고, 합의 각 항은 $\int_0^1t^{2k}\thinspace dt=1/(2k+1)$ 이다. 처음 $n$ 항의 부분합을 $S\_n$ 이라 하면 다음이 된다.

$$
\frac{\pi}{4}=S_n+(-1)^n\int_0^1\frac{t^{2n}}{1+t^2}\thinspace dt
$$

$0\le t\le1$ 에서 $1+t^2\ge1$ 이므로 나머지 적분은 다음으로 눌린다. 따라서 $n\to\infty$ 에서 $S\_n\to\pi/4$ 다.

$$
\int_0^1\frac{t^{2n}}{1+t^2}\thinspace dt\le\int_0^1t^{2n}\thinspace dt=\frac{1}{2n+1}
$$

$x=1$ 은 멱급수의 수렴반경의 경계이므로 멱급수의 일반 정리만으로는 $x=1$ 에서의 등식이 나오지 않는다. 위 증명은 나머지를 직접 적어 이 문제를 피한다. 급수가 수렴한다는 것 자체는 [급수의 수렴판정](series-convergence.md)의 교대급수 판정에서도 나온다.

## 수렴의 느림

오차는 대략 $1/(4n)$ 이다. 교대급수에서 부분합의 오차는 다음 항의 절반쯤이기 때문이다. $4S\_n$ 으로 $\pi$ 를 소수점 아래 여섯 자리까지 맞추려면 항이 수백만 개 필요하다.

## Machin 공식

수렴을 빠르게 하려면 $1$ 보다 작은 $x$ 에서 아크탄젠트 급수를 쓴다. Machin 공식(Machin's formula)은 다음 등식이다.

$$
\frac{\pi}{4}=4\arctan\frac15-\arctan\frac{1}{239}
$$

$\arctan(1/5)$ 의 급수는 항이 $25$ 배씩 줄어들므로 항 하나마다 소수 한 자리 넘게 맞는다. 등식은 복소수 곱의 편각이 편각의 합이라는 데서 나온다. $5+i$ 의 편각은 $\arctan(1/5)$, $239-i$ 의 편각은 $-\arctan(1/239)$ 이고, 곱을 직접 계산하면 실부와 허부가 같으므로 편각이 $\pi/4$ 다.

$$
\begin{aligned}
(5+i)^4&=476+480i\cr
(476+480i)(239-i)&=114244+114244i
\end{aligned}
$$

Machin 은 1706 년에 이 공식으로 $\pi$ 를 소수점 아래 100 자리까지 계산했다.

# 활용

- 격자점의 수. 반지름 $R$ 인 원 안의 격자점 수는 $\pi R^2$ 에 가깝다. 이 수를 두 제곱수의 합으로 나타내는 방법의 수로 세면 $4R^2$ 에 $1-1/3+1/5-\cdots$ 를 곱한 꼴이 나오고, 두 계산이 같다는 것에서 이 공식이 다시 나온다. [Gauss 원 문제](gauss-circle-problem.md)가 그 오차를 다룬다.
- [Dirichlet L 함수](dirichlet-l-functions.md). 이 급수는 법 $4$ 의 비자명 지표의 $L$ 함수의 $s=1$ 값이고, 값이 $0$ 이 아니라는 것이 $4$ 로 나누어 나머지가 $1$ 인 소수가 무한히 많다는 증명에 쓰인다.
- 수렴 가속. 교대급수의 수렴을 빠르게 하는 [Euler 변환](euler-transform.md) 같은 방법의 시험 예로 쓰인다.

[^1]: G. W. Leibniz, "De vera proportione circuli ad quadratum circumscriptum in numeris rationalibus expressa", Acta Eruditorum (1682), 41–46.

# 연관 문서

## 선수지식

- [삼각함수](trigonometric-functions.md)

## 더 알아보기

- [Catalan 상수](catalan-constant.md)

#analysis #number_theory
