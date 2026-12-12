# Riemann 의 미분 불가능 함수

# 개요

**Riemann 의 미분 불가능 함수(Riemann's nondifferentiable function)** 는 사인 곡선 $\sin(n^2x)$ 를 진폭 $1/n^2$ 로 줄여 모두 더한 연속함수다. Riemann 은 이 함수가 어느 점에서도 미분 가능하지 않다고 여겼다고 전해진다. [Weierstrass 함수](weierstrass-function.md)는 진동수를 $3,9,27,\dots$ 처럼 배로 키워 미분 불가능성을 얻는데, 진동수를 $1,4,9,16,\dots$ 처럼 천천히 키워도 같은 일이 일어나는가가 물음이다.

답은 거의 그렇다는 것이다. 이 함수는 $\pi$ 의 유리수배 가운데 분자와 분모가 모두 홀수인 점에서만 미분 가능하고, 그 점들에서 기울기는 언제나 $-1/2$ 이다.

# 직관

함수를 다음과 같이 둔다.

$$
R(x)=\sum_{n=1}^{\infty}\frac{\sin(n^2x)}{n^2}=\sin x+\frac{\sin 4x}{4}+\frac{\sin 9x}{9}+\cdots
$$

진폭의 합은 $\pi^2/6$ 이므로 합이 모든 $x$ 에서 정해진다. 항마다 미분하면 $\cos(n^2x)$ 의 합이 나오는데, 이 항들은 크기가 $0$ 으로 줄지 않는다.

$x=0$ 에서는 $\cos 0=1$ 을 끝없이 더하므로 기울기가 정해질 수 없다. 작은 $h\gt 0$ 에서 $t=n\sqrt h$ 로 두면 $n$ 이 $1$ 늘 때 $t$ 는 $\sqrt h$ 씩 늘고, 항은 $h\sin(t^2)/t^2$ 이다. 그래서 합을 적분으로 바꾸면 다음이다.

$$
\begin{aligned}
R(h)&\approx\sqrt h\int_0^\infty\frac{\sin(t^2)}{t^2}\thinspace dt\cr
&=\sqrt h\int_0^\infty 2\cos(t^2)\thinspace dt=\sqrt{\frac{\pi h}{2}}
\end{aligned}
$$

둘째 줄은 부분적분이고, 마지막은 Fresnel 적분 $\int_0^\infty\cos(t^2)dt=\frac12\sqrt{\pi/2}$ 이다. 그래서 그래프는 $0$ 에서 수직에 가깝게 솟는다.

$x=\pi$ 에서는 $n^2$ 과 $n$ 의 홀짝이 같아 $\cos(n^2\pi)=(-1)^n$ 이므로 미분한 항들의 합은 $-1+1-1+1-\cdots$ 다. 이 합도 수렴하지 않지만 부분합이 $-1$ 과 $0$ 을 오가고 그 평균은 $-1/2$ 이다. 실제로 $R$ 은 $\pi$ 에서 미분 가능하고 $R'(\pi)=-1/2$ 이다[^3].

# 정의

Riemann 의 미분 불가능 함수는 다음 함수다.

$$
R(x)=\sum_{n=1}^{\infty}\frac{\sin(n^2x)}{n^2}
$$

$\vert\sin(n^2x)/n^2\vert\le 1/n^2$ 이고 $\sum 1/n^2$ 이 수렴하므로 Weierstrass 판정법에 따라 급수가 [균등수렴](uniform-convergence.md)한다. 그래서 $R$ 은 연속이고 주기가 $2\pi$ 다.

Weierstrass 가 1872 년 강연에서 이 함수를 Riemann 의 예로 소개했고, 증명이 없어 대신 자신의 함수를 내놓았다[^1].

# 성질

## 무리수배에서의 미분 불가능성

$x/\pi$ 가 무리수인 점에서 $R$ 은 미분 가능하지 않다. Hardy 는 1916 년에 이것과 함께, $x/\pi$ 가 $2p/(4q+1)$ 이나 $(2p+1)/(2q)$ 꼴인 유리수인 점에서도 미분 가능하지 않음을 보였다[^2].

증명의 요지. $R$ 을 theta 함수 $\sum e^{in^2\tau}$ 의 적분으로 쓰고, theta 함수가 모듈러 변환 $\tau\mapsto -1/\tau$ 아래에서 바뀌는 규칙으로 $x$ 근처의 증가량을 $x/\pi$ 의 연분수 근사로 적는다.

## 유리수배에서의 미분 가능성

$x/\pi=(2p+1)/(2q+1)$ 이면 $R$ 은 $x$ 에서 미분 가능하고 $R'(x)=-1/2$ 이다. 그 밖의 유리수배에서는 미분 가능하지 않다[^3][^4].

직관 절의 $x=\pi$ 는 $p=q=0$ 인 경우다. $x=3\pi$ 와 $x=\pi/3$ 에서도 기울기가 $-1/2$ 이다. 그래서 $R$ 이 미분 가능한 점은 조밀하지만 셀 수 있는 개수이고, 미분 가능한 점의 집합은 Lebesgue [측도](measure.md)가 $0$ 이다.

## 점마다 다른 거칠기

$x$ 에서 $\vert R(x+h)-R(x)\vert\le C\vert h\vert^{\alpha}$ 가 성립하는 가장 큰 $\alpha$ 를 $x$ 에서의 Hölder 지수(Hölder exponent)라 한다. Weierstrass 함수는 모든 점에서 같은 지수를 갖지만, $R$ 의 지수는 $x/\pi$ 가 유리수로 얼마나 잘 근사되는지에 따라 점마다 다르다. Jaffard 는 지수마다 그 지수를 갖는 점의 집합의 [Hausdorff 차원](hausdorff-dimension.md)을 구했다[^5].

# 활용

- 미분 불가능성과 진동수. 진동수가 배로 늘지 않고 $n^2$ 처럼 다항식으로 늘어도 미분 가능한 점이 측도 $0$ 이 된다. 미분 가능한 점은 [Diophantine 근사](diophantine-approximation.md)의 성질로 정해진다.
- 수론과의 연결. $R$ 은 $\sum e^{in^2x}/n^2$ 의 허수부이고, 미분 가능성의 증명에 theta 함수의 모듈러 변환 규칙을 쓴다.

[^1]: K. Weierstrass, 1872 년 7 월 18 일 Berlin 학술원 강연. P. du Bois-Reymond, "Versuch einer Classification der willkürlichen Functionen reeller Argumente nach ihren Aenderungen in den kleinsten Intervallen", Journal für die reine und angewandte Mathematik 79 (1875), 21–37 에 실렸다.
[^2]: G. H. Hardy, "Weierstrass's non-differentiable function", Transactions of the American Mathematical Society 17 (1916), 301–325.
[^3]: J. Gerver, "The differentiability of the Riemann function at certain rational multiples of π", American Journal of Mathematics 92 (1970), 33–55.
[^4]: J. Gerver, "More on the differentiability of the Riemann function", American Journal of Mathematics 93 (1971), 33–41.
[^5]: S. Jaffard, "The spectrum of singularities of Riemann's function", Revista Matemática Iberoamericana 12 (1996), 441–460.

# 연관 문서

## 선수지식

- [Weierstrass 함수](weierstrass-function.md)

## 더 알아보기

아직 연결한 문서가 없다.

#analysis #number_theory
