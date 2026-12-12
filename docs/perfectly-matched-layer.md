# 완전 정합층

# 개요

**완전 정합층(perfectly matched layer, PML)** 은 끝없이 퍼져 나가는 파동을 유한한 영역에서 계산할 때, 영역의 가장자리에 덧대어 들어온 파동을 되튀기지 않고 흡수하는 층이다. 안테나에서 나온 전파를 상자 안에서 계산하면 상자의 벽에서 전파가 되튀어 들어와, 벽이 없는 열린 공간의 답과 달라진다. 완전 정합층은 층 안에서 전기장과 자기장을 같은 비율로 줄여 층의 입구에서 반사가 생기지 않게 하고, 층을 지나는 동안 파동을 지수적으로 줄인다.

# 직관

[Yee 방법](yee-scheme.md)의 평면파 식 $E\_t=-c\thinspace b\_x$, $b\_t=-c\thinspace E\_x$ 를 $x\lt 0$ 에서 푼다. 오른쪽으로 가는 파동 $E=b=e^{i(kx-\omega t)}$, $k=\omega/c$ 가 $x=0$ 에 닿는다. 먼저 $x\gt 0$ 에 전류가 흐르는 물질을 두어 $E\_t+\sigma E=-c\thinspace b\_x$ 로 바꾼다. 그 안에서 $E$, $b$ 가 모두 $e^{i(k'x-\omega t)}$ 에 비례한다고 두면 $\partial\_t$ 는 $-i\omega$ 로, $\partial\_x$ 는 $ik'$ 으로 바뀐다.

$$
\begin{aligned}
(\sigma-i\omega)E&=-ick'\thinspace b\cr
-i\omega\thinspace b&=-ick'\thinspace E
\end{aligned}
$$

둘째 식에서 $b=(ck'/\omega)E$ 이고, 이를 첫째 식에 넣고 양변에 $i\omega$ 를 곱하면 파수 $k'$ 이 만족하는 식이 나온다.

$$
c^2k'^2=\omega^2+i\sigma\omega
$$

$x=0$ 에서 되튀는 파동의 진폭을 $R$, 들어간 파동의 진폭을 $T$ 라 하자. $E$ 가 이어지면 $1+R=T$ 이고, $E\_x$ 가 이어지면 $k(1-R)=k'T$ 이다. 두 식에서 $T$ 를 지우면 $R=(k-k')/(k+k')$ 이다. $\sigma=\omega$ 이면 $k'/k=\sqrt{1+i}$ 이고, $1+i$ 의 크기가 $\sqrt2$, 편각이 $\pi/4$ 이므로 그 제곱근은 크기 $2^{1/4}$, 편각 $\pi/8$ 인 $1.099+0.455i$ 다. 이를 $R$ 에 넣으면 분자의 크기가 $0.466$, 분모의 크기가 $2.148$ 이어서 $\vert R\vert\approx 0.22$ 다. 들어온 파동의 $22$ 퍼센트가 물질의 입구에서 되튄다.

되튀는 이유는 물질 안에서 $E$ 와 $b$ 의 비가 바깥과 달라지기 때문이다. 그래서 $b$ 에도 같은 $\sigma$ 를 넣어 $b\_t+\sigma b=-c\thinspace E\_x$ 로 바꾼다. 그러면 두 식이 $(\sigma-i\omega)E=-ick'\thinspace b$ 와 $(\sigma-i\omega)b=-ick'\thinspace E$ 로 같은 꼴이 되어, $E=b$ 인 파동이 물질 안에서도 해가 된다. $E=b$ 를 넣고 양변을 $-i$ 로 나누면 그 파수는 다음이다.

$$
ck'=\omega+i\sigma
$$

입구 양쪽에서 같은 꼴의 파동이 이어지므로 $R=0$ 이다. 물질 안의 진폭은 $e^{-\sigma x/c}$ 로 준다. 아래 그림의 파란 곡선은 $x\lt 0$ 에서 진폭이 그대로인 파동이 $0\lt x\lt L$ 의 층에서 줄어 벽 $x=L$ 에 닿기 전에 거의 $0$ 이 되는 모양이다.

![x 가 0 보다 작은 쪽에서 진폭이 일정하게 진동하는 파란 곡선이 0 에서 L 까지 하늘색 층에 들어가 점점 줄어들고, x = L 의 굵은 벽에서는 거의 0 이 된 그림](figures/perfectly-matched-layer-decay.svg)

# 정의

## 복소 좌표 늘이기

각진동수 $\omega$ 로 진동하는 파동에서 $\sigma(x)\ge 0$ 에 대해 다음 복소 좌표를 둔다.

$$
\tilde x=x+\frac{i}{\omega}\int_0^x\sigma(s)\thinspace ds,\qquad\frac{\partial}{\partial\tilde x}=\frac{1}{1+i\sigma(x)/\omega}\frac{\partial}{\partial x}
$$

이 좌표 바꿈을 **복소 좌표 늘이기(complex coordinate stretching)** 라 한다. 둘째 식은 $\tilde x$ 를 $x$ 로 미분한 값이 $1+i\sigma(x)/\omega$ 이므로 연쇄법칙에서 나온다. [파동방정식](wave-equation.md)의 $\partial/\partial x$ 를 $\partial/\partial\tilde x$ 로 바꾸면 해는 $e^{i(k\tilde x-\omega t)}$ 다. 지수의 $ik\tilde x$ 를 풀면 다음이다.

$$
ik\tilde x=ikx-\frac{k}{\omega}\int_0^x\sigma(s)\thinspace ds
$$

첫 항은 위상만 바꾸므로 해의 크기는 $e^{-(k/\omega)\int\_0^x\sigma}$ 다. 직관 절의 일정한 $\sigma$ 에서는 $k/\omega=1/c$ 이므로 $k\tilde x=kx+i\sigma x/c$ 이고, 직관 절의 파수 $ck'=\omega+i\sigma$ 와 같다.

## 완전 정합층

계산 영역의 가장자리에서 경계에 수직인 좌표만 복소 좌표로 늘이고, 그 밖에서는 $\sigma=0$ 으로 둔 층을 완전 정합층이라 한다. 층의 두께를 $L$ 이라 하면 층의 바깥 끝에는 보통 반사하는 벽을 둔다. 시간 영역에서 $1/(1+i\sigma/\omega)$ 는 보조 변수를 하나 더 두는 식으로 계산하고, 1 차원의 [Maxwell 방정식](maxwell-equations.md)에서는 직관 절처럼 $E$ 와 $b$ 에 같은 $\sigma$ 를 넣는 것과 같다.

2 차원과 3 차원에서는 Bérenger 가 장을 경계에 수직인 성분과 평행한 성분으로 나눠 각각 다른 $\sigma$ 로 줄이는 형태로 처음 만들었다[^1]. 복소 좌표 늘이기는 같은 층을 좌표 바꿈으로 다시 적은 것이다[^2].

# 성질

## 입구의 무반사

연속 문제에서 완전 정합층의 입구는 모든 각진동수와 모든 입사각의 평면파에 대해 반사가 없다[^1][^2]. 층 안의 식은 $\tilde x$ 좌표로 적은 원래의 파동방정식이고, 해는 $\sigma=0$ 인 쪽의 해를 $x$ 에서 $\tilde x$ 로 해석적으로 이어 붙인 것이다. 그래서 입구 양쪽에서 해가 그대로 이어진다.

## 층 안의 감쇠

입사각이 $\theta$ 인 평면파는 경계에 수직인 파수가 $k\cos\theta$ 이므로 층 안에서 크기가 다음 비율로 준다.

$$
\exp\Bigl(-\frac{\cos\theta}{c}\int_0^x\sigma(s)\thinspace ds\Bigr)
$$

바깥 벽에서 되튀어 입구로 돌아오면 이 지수가 두 배가 된다. 비스듬히 스치는 파동은 $\cos\theta$ 가 작아 덜 준다.

## 소멸파와 복소 진동수 이동

경계에 수직인 방향으로 진동하지 않고 $e^{-\beta x}$ $(\beta\gt 0)$ 로 줄어드는 파동을 **소멸파(evanescent wave)** 라 한다. 층 안에서 이 파동은 $e^{-\beta\tilde x}$ 가 되는데, $\tilde x$ 의 허수부는 위상만 바꾸므로 크기는 층 밖과 같은 $e^{-\beta x}$ 다. 완전 정합층은 소멸파를 더 줄이지 않는다.

늘이는 비율 $1+i\sigma/\omega$ 를 다음으로 바꾼 층을 **복소 진동수 이동 완전 정합층(complex frequency shifted PML)** 이라 한다.[^4]

$$
s(\omega)=\kappa+\frac{\sigma}{\alpha-i\omega},\qquad\kappa\ge 1,\quad\alpha\ge 0
$$

$\kappa=1$, $\alpha=0$ 이면 $\sigma/(-i\omega)=i\sigma/\omega$ 이므로 원래의 층이다. 분수의 분모와 분자에 $\alpha+i\omega$ 를 곱하면 $s$ 의 실수부와 허수부가 갈린다.

$$
s(\omega)=\kappa+\frac{\sigma\alpha}{\alpha^2+\omega^2}+i\thinspace\frac{\sigma\omega}{\alpha^2+\omega^2}
$$

실수부가 $1$ 보다 크면 소멸파가 $e^{-\beta\thinspace\mathrm{Re}\thinspace s\thinspace x}$ 로 더 빨리 준다. 진행파 $e^{ik\tilde x}$ 는 $k=\omega/c$ 에 허수부를 곱한 만큼 주므로 감쇠 지수가 $\sigma\omega^2/\bigl(c(\alpha^2+\omega^2)\bigr)$ 다. $\alpha\gt 0$ 이면 이 값이 $\omega\to 0$ 에서 $0$ 으로 가므로, 낮은 진동수의 진행파는 덜 흡수된다. Yee 방법에서는 $1/s$ 를 시간 영역의 합성곱으로 바꾸고 그 합성곱을 보조 변수 하나의 점화식으로 계산한다.[^5]

## 격자에서의 반사

격자에서는 $\sigma$ 가 한 칸 사이에 크게 바뀌면 그 자리에서 반사가 생긴다. 그래서 $\sigma(x)=\sigma\_{\max}(x/L)^m$ 처럼 천천히 키우고 $m$ 은 보통 $2$ 에서 $4$ 로 잡는다. 이때 층 전체의 적분은 $\int\_0^L\sigma\_{\max}(x/L)^m dx=\sigma\_{\max}L/(m+1)$ 이다. 바깥 벽에서 되튀어 돌아오면 층을 두 번 지나므로, 층 안의 감쇠 지수에 이 적분과 $2$ 를 넣은 것이 이론 반사 계수다[^3].

$$
R(\theta)=\exp\Bigl(-\frac{2\cos\theta\thinspace\sigma_{\max}L}{(m+1)c}\Bigr)
$$

$\theta=0$, $m=3$ 에서 $\sigma\_{\max}L/c=12$ 로 잡으면 지수가 $2\cdot12/4=6$ 이어서 $R=e^{-6}\approx 0.0025$ 다.

# 활용

- 시간 영역 전자기 계산. Yee 방법의 계산 영역을 몇 칸에서 수십 칸 두께의 완전 정합층으로 둘러싸 열린 공간의 산란과 복사를 계산한다[^3].
- 주파수 영역 계산. 한 각진동수의 파동방정식을 유한요소로 풀 때, 복소 좌표 늘이기로 바꾼 계수를 층 안에 넣어 바깥으로 나가는 파동만 남긴다.
- 음향과 탄성파. 음파와 지진파의 계산 영역 가장자리에도 같은 복소 좌표 늘이기를 쓴다.

[^1]: Jean-Pierre Bérenger, "A perfectly matched layer for the absorption of electromagnetic waves", *Journal of Computational Physics* **114** (1994), 185–200.
[^2]: Weng Cho Chew, William H. Weedon, "A 3D perfectly matched medium from modified Maxwell's equations with stretched coordinates", *Microwave and Optical Technology Letters* **7** (1994), 599–604.
[^3]: Allen Taflove, Susan C. Hagness, *Computational Electrodynamics: The Finite-Difference Time-Domain Method*, 3rd ed., Artech House, 2005.
[^4]: Mustafa Kuzuoglu, Raj Mittra, "Frequency dependence of the constitutive parameters of causal perfectly matched anisotropic absorbers", *IEEE Microwave and Guided Wave Letters* **6** (1996), 447–449.
[^5]: J. Alan Roden, Stephen D. Gedney, "Convolution PML (CPML): an efficient FDTD implementation of the CFS–PML for arbitrary media", *Microwave and Optical Technology Letters* **27** (2000), 334–339.

# 연관 문서

## 선수지식

- [Yee 방법](yee-scheme.md)
- [파동방정식](wave-equation.md)

## 더 알아보기

아직 연결한 문서가 없다.

#analysis #algorithms #complex_analysis
