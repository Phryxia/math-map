# Hilbert 변환

# 개요

**Hilbert 변환(Hilbert transform)** 은 실직선 위의 함수에서 각 주파수 성분의 위상을 $90$ 도 늦춘 함수를 만드는 변환이다. $\cos x$ 는 $\sin x$ 로, $\cos 3x$ 는 $\sin 3x$ 로 간다. 실직선 위의 함수 $f$ 를 상반평면의 [정칙함수](holomorphic-functions.md)의 실부로 늘렸을 때, Hilbert 변환은 그 허부가 실직선에서 갖는 값을 적분 하나로 준다.

# 직관

실직선에서 $u(x)=\cos x$ 가 주어졌다. 상반평면 $y\gt 0$ 에서 유계이고 경계값이 $\cos x$ 인 [조화함수](harmonic-functions.md)는 $e^{-y}\cos x$ 다. 이 함수는 $F(z)=e^{iz}=e^{-y}(\cos x+i\sin x)$ 의 실부이므로 조화 켤레가 $e^{-y}\sin x$ 이고, 그 경계값은 $\sin x$ 다.

$\cos 3x$ 에서 같은 계산을 하면 $F(z)=e^{3iz}$ 이고 경계에서 허부가 $\sin 3x$ 다. 주파수가 음수인 $e^{-ix}$ 는 상반평면에서 유계인 정칙함수로 늘어나지 않고, $\cos x=(e^{ix}+e^{-ix})/2$ 에서 $e^{ix}$ 성분에는 $-i$ 를, $e^{-ix}$ 성분에는 $i$ 를 곱해야 $\sin x$ 가 나온다. 그래서 이 과정은 양의 주파수에 $-i$, 음의 주파수에 $i$ 를 곱하는 일이다.

일반적인 $f$ 에서 조화 켤레의 경계값을 적분으로 쓰면 핵이 $1/(\pi(x-y))$ 이다. 이 핵은 $y=x$ 근처에서 적분 가능하지 않으므로, $x$ 를 중심으로 대칭인 구간을 빼고 적분한 뒤 극한을 취한다.

# 정의

$f\in L^p(\mathbb R)$ $(1\le p\lt\infty)$ 의 Hilbert 변환은 다음 주값 적분이다.

$$
Hf(x)=\frac1\pi\lim_{\varepsilon\to 0}\int_{\vert x-y\vert\gt\varepsilon}\frac{f(y)}{x-y}\thinspace dy
$$

극한은 거의 모든 $x$ 에서 존재한다. [Fourier 변환](fourier-transform.md)으로 쓰면 다음과 같다.

$$
\widehat{Hf}(\xi)=-i\thinspace\mathrm{sgn}(\xi)\thinspace\hat f(\xi)
$$

직관 절의 계산이 이 식의 $\xi=\pm 1,\pm 3$ 인 경우다. 함수 $f+iHf$ 를 $f$ 의 해석 신호(analytic signal)라 하고, 그 Fourier 변환은 음의 주파수에서 $0$ 이다.

구간의 지시함수 $f=\mathbf 1\_{\lbrack 0,1\rbrack}$ 에서는 적분이 바로 계산된다.

$$
Hf(x)=\frac1\pi\log\left\vert\frac{x}{x-1}\right\vert
$$

# 성질

## L² 위의 등거리

$\vert -i\thinspace\mathrm{sgn}\thinspace\xi\vert=1$ 이므로 Plancherel 정리에서 $\Vert Hf\Vert\_2=\Vert f\Vert\_2$ 다. $(-i\thinspace\mathrm{sgn}\thinspace\xi)^2=-1$ 이므로 $H^2=-I$ 이고, $H$ 는 $L^2$ 의 유니터리 작용소다. $\cos x$ 를 두 번 변환하면 $\sin x$ 를 거쳐 $-\cos x$ 가 된다.

## 조화 켤레의 경계값

$f\in L^p$ $(1\le p\lt\infty)$ 의 Poisson 적분 $u=P\_y\ast f$ 의 조화 켤레는 켤레 Poisson 핵 $Q\_y(x)=x/(\pi(x^2+y^2))$ 와의 합성곱 $v=Q\_y\ast f$ 다. $y\to 0$ 이면 $v(x,y)$ 는 거의 모든 $x$ 에서 $Hf(x)$ 로 수렴한다. 직관 절의 $e^{-y}\sin x$ 가 $\cos x$ 의 이 $v$ 다.

## M. Riesz 정리

> **정리.** $1\lt p\lt\infty$ 이면 상수 $C\_p$ 가 있어 모든 $f\in L^p$ 에서 $\Vert Hf\Vert\_p\le C\_p\Vert f\Vert\_p$ 다[^1].

이를 **M. Riesz 정리(M. Riesz theorem)** 라 한다. 가장 작은 $C\_p$ 는 $1\lt p\le 2$ 에서 $\tan(\pi/2p)$, $p\ge 2$ 에서 $\cot(\pi/2p)$ 다[^2]. 증명의 요지는 $p=2$ 의 등거리와 아래의 약형 $(1,1)$ 부등식을 [Marcinkiewicz 보간 정리](marcinkiewicz-interpolation.md)로 이어 $1\lt p\le 2$ 를 얻고, $H$ 의 수반이 $-H$ 라는 쌍대성으로 $p\gt 2$ 를 얻는 것이다.

## 끝점의 거동

$p=1$ 에서는 다음 약형 부등식만 성립한다[^3].

$$
\bigl\vert\lbrace x:\vert Hf(x)\vert\gt\lambda\rbrace\bigr\vert\le\frac{C}{\lambda}\Vert f\Vert\_1
$$

정의 절의 $\mathbf 1\_{\lbrack 0,1\rbrack}$ 은 두 끝점이 반례다. $\vert x\vert$ 가 크면 $Hf(x)\approx 1/(\pi x)$ 라 $Hf\notin L^1$ 이고, $x=0,1$ 근처에서 로그로 발산하므로 $f\in L^\infty$ 인데 $Hf\notin L^\infty$ 다.

## 평행이동과 확대

$H$ 는 평행이동 $f(x)\mapsto f(x-a)$ 와 양수배 확대 $f(x)\mapsto f(rx)$ $(r\gt 0)$ 와 교환한다. 반사 $f(x)\mapsto f(-x)$ 와는 부호가 바뀌며 교환한다. 평행이동, 확대와 교환하는 $L^2$ 위의 유계 작용소는 $aI+bH$ 꼴뿐이고, 반사와 부호가 바뀌며 교환하는 것은 $H$ 의 상수배뿐이다.

# 활용

- [해석 신호](analytic-signal.md). 진폭이 천천히 변하는 진동 $a(x)\cos\omega x$ 에서 $\vert f+iHf\vert$ 가 포락선 $a(x)$ 를 준다.
- [Fourier 급수](fourier-series.md)의 $L^p$ 수렴. 원 위의 Hilbert 변환인 켤레 함수가 $L^p$ 유계이면 부분합 $S\_Nf$ 가 $1\lt p\lt\infty$ 에서 $L^p$ 수렴한다. 부분합이 $f$ 에 $e^{\pm iNx}$ 를 곱한 함수의 켤레 함수로 적히기 때문이다.
- [Calderón–Zygmund 이론](calderon-zygmund-theory.md). 핵 $1/(\pi z)$ 의 특이적분이 $H$ 이고, 이 이론은 M. Riesz 정리를 고차원의 특이적분으로 넓힌다.
- [실 Hardy 공간](real-hardy-spaces.md). $H^1(\mathbb R)$ 은 $f$ 와 $Hf$ 가 모두 적분 가능한 함수의 공간이다.
- 인과적 응답 함수. 시각 $0$ 이전에 $0$ 인 응답의 Fourier 변환은 실부와 허부가 서로의 Hilbert 변환이다. 광학의 Kramers–Kronig 관계(Kramers–Kronig relations)가 이것이다.

[^1]: M. Riesz, "Sur les fonctions conjuguées", *Mathematische Zeitschrift* 27 (1928), 218–244.
[^2]: S. K. Pichorides, "On the best values of the constants in the theorems of M. Riesz, Zygmund and Kolmogorov", *Studia Mathematica* 44 (1972), 165–179.
[^3]: A. N. Kolmogorov, "Sur les fonctions harmoniques conjuguées et les séries de Fourier", *Fundamenta Mathematicae* 7 (1925), 24–29.

# 연관 문서

## 선수지식

- [Fourier 변환](fourier-transform.md)
- [조화함수](harmonic-functions.md)

## 더 알아보기

- [Calderón–Zygmund 이론](calderon-zygmund-theory.md)

#analysis #signal_processing #complex_analysis #functional_analysis
