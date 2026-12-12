# Viète 무한곱

# 개요

**Viète 무한곱(Viète's formula)** 은 원주율을 $2$ 와 제곱근만으로 된 인수의 무한곱으로 나타내는 등식이다. 반지름 $1$ 인 원에 정사각형, 정팔각형, 정십육각형을 차례로 내접시키면 넓이가 $2, 2.828, 3.061, \dots$ 로 원의 넓이 $\pi$ 에 다가간다. 변의 수를 두 배로 늘릴 때마다 넓이에 곱해지는 비를 반각 공식으로 구해 모두 곱하면 $2/\pi$ 가 제곱근의 곱으로 나온다.

# 직관

반지름 $1$ 인 원에 내접하는 정 $n$ 각형은 꼭짓각이 $2\pi/n$ 인 이등변삼각형 $n$ 개로 나뉜다. 그래서 넓이는 다음과 같다.

$$
A_n=\frac{n}{2}\sin\frac{2\pi}{n}
$$

$A_4=2$, $A_8=2\sqrt 2\approx 2.828$, $A_{16}\approx 3.061$, $A_{32}\approx 3.121$ 이다. 변의 수를 두 배로 하면 넓이의 비는 사인의 배각 공식 $\sin 2t=2\sin t\cos t$ 에 따라 다음과 같다.

$$
\frac{A_{2n}}{A_n}=\frac{2\sin(\pi/n)}{\sin(2\pi/n)}=\frac{1}{\cos(\pi/n)}
$$

정사각형에서 출발해 이 비를 거듭 곱하면 다음이 나온다.

$$
A_{2^{k+1}}=\frac{2}{\cos(\pi/4)\cos(\pi/8)\cdots\cos(\pi/2^k)}
$$

$k\to\infty$ 에서 좌변은 $\pi$ 로 가므로 코사인들의 곱은 $2/\pi$ 로 간다.

코사인의 값은 반각 공식 $2\cos(t/2)=\sqrt{2+2\cos t}$ 로 차례로 구한다. 이 공식은 $\cos t=2\cos^2(t/2)-1$ 을 $\cos(t/2)$ 에 대해 푼 것이고, $0\lt t\lt\pi$ 에서 $\cos(t/2)\gt 0$ 이라 양의 제곱근을 고른다. $2\cos(\pi/4)=\sqrt 2$ 이고, $2\cos(\pi/8)=\sqrt{2+\sqrt 2}$ 이다. 그 다음은 $\sqrt 2$ 자리에 $\sqrt{2+\sqrt 2}$ 를 넣은 것이다.

# 정의

$c_1=\sqrt 2$, $c_{k+1}=\sqrt{2+c_k}$ 로 둔다. Viète 무한곱은 다음 등식이다[^1].

$$
\frac{2}{\pi}=\prod_{k=1}^{\infty}\frac{c_k}{2}=\frac{\sqrt 2}{2}\cdot\frac{\sqrt{2+\sqrt 2}}{2}\cdot\frac{\sqrt{2+\sqrt{2+\sqrt 2}}}{2}\cdots
$$

[삼각함수](trigonometric-functions.md)의 반각 공식에 따라 $c_k=2\cos(\pi/2^{k+1})$ 이다. 직관 절의 코사인 $\cos(\pi/4),\cos(\pi/8),\dots$ 이 차례로 $c_1/2,c_2/2,\dots$ 다.

# 성질

## 증명

배각 공식 $\sin x=2\sin(x/2)\cos(x/2)$ 의 우변에 있는 $\sin(x/2)$ 에 같은 공식을 다시 쓰면 인수 $2$ 와 코사인이 하나씩 늘어난다.

$$
\begin{aligned}
\sin x&=2\sin\frac x2\cos\frac x2\cr
&=4\sin\frac x4\cos\frac x4\cos\frac x2
\end{aligned}
$$

이것을 $n$ 번 거듭 쓰면 다음이 나온다.

$$
\sin x=2^n\sin\frac{x}{2^n}\prod_{k=1}^{n}\cos\frac{x}{2^k}
$$

$x=\pi/2$ 를 넣으면 좌변은 $1$ 이고 우변의 코사인은 $\cos(\pi/4),\dots,\cos(\pi/2^{n+1})$ 이다. 남은 인수는 $t=\pi/2^{n+1}$ 로 두면 $2^n\sin t=\frac{\pi}{2}\cdot\frac{\sin t}{t}$ 이고, $t\to 0$ 에서 $\sin t/t\to 1$ 이므로 $\pi/2$ 로 간다. 그래서 $\prod_{k\ge 1}\cos(\pi/2^{k+1})=2/\pi$ 이고, 이것이 정의의 등식이다.

## 일반형

같은 식을 $x\ne 0$ 으로 나누면 모든 $x\ne 0$ 에서 다음이 성립한다. Euler 가 쓴 꼴이다.

$$
\frac{\sin x}{x}=\prod_{k=1}^{\infty}\cos\frac{x}{2^k}
$$

$x=\pi/2$ 가 Viète 무한곱이다.

## 수렴 속도

$n$ 개의 인수까지 곱한 값의 상대오차는 $2^n\sin(\pi/2^{n+1})$ 과 $\pi/2$ 의 상대 차이와 같다. $\sin t=t-t^3/6+\cdots$ 이므로 그 차이는 $t^2/6$ 쯤이고 $t=\pi/2^{n+1}$ 이다. 인수를 하나 더할 때마다 오차가 $1/4$ 로 줄어서 맞는 소수 자릿수가 약 $0.6$ 자리씩 는다.

# 활용

- 원주율의 계산. 1593 년의 이 공식은 유럽 수학에서 처음 쓰인 무한곱이다. 정다각형으로 원을 근사하는 Archimedes 의 방법을 곱으로 적은 것이고, 1655 년에 나온 다른 무한곱으로 [Wallis 곱](wallis-product.md)이 있다.
- [특성함수](characteristic-functions.md)의 곱. 독립인 동전 던지기로 $\pm 1/2^k$ 를 골라 모두 더한 값은 구간 $\lbrack -1,1\rbrack$ 의 균등분포를 따른다. 그 특성함수 $\sin t/t$ 가 각 항의 특성함수 $\cos(t/2^k)$ 의 곱이라는 것이 일반형 절의 등식이다.

[^1]: F. Viète, *Variorum de rebus mathematicis responsorum liber VIII*, 1593. 현대적 서술은 P. Beckmann, *A History of π*, St. Martin's Press, 1971.

# 연관 문서

## 선수지식

- [삼각함수](trigonometric-functions.md)

## 더 알아보기

아직 연결한 문서가 없다.

#analysis #probability
