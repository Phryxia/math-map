# Radon 변환

# 개요

**Radon 변환(Radon transform)** 은 평면 위의 함수를 받아, 평면의 직선마다 그 직선을 따라 함수를 적분한 값을 주는 변환이다[^1]. 물체 속의 밀도 $f$ 를 직접 볼 수는 없고, 물체를 가로지르는 직선마다 $f$ 를 더한 값만 잴 수 있다고 하자. 컴퓨터 단층 촬영(computed tomography, CT)이 이런 처지이고, 이를 개발한 Cormack 과 Hounsfield 가 1979 년 노벨 생리의학상을 받았다[^6]. 직선마다의 적분에서 $f$ 를 되찾는 문제가 Radon 변환의 역변환이고, [Fourier 변환](fourier-transform.md)을 거치면 그 답이 나온다.

# 직관

반지름 $r$ 인 원판의 지시함수 $\chi$ 를 본다. 원점에서 거리 $s$ 만큼 떨어진 직선은 $\vert s\vert\le r$ 일 때 원판을 길이 $2\sqrt{r^2-s^2}$ 의 선분으로 자르고, $\vert s\vert\gt r$ 이면 원판을 만나지 않는다. 그래서 이 함수의 Radon 변환은 직선의 방향과 상관없이 다음과 같다[^3].

$$
R\chi(\theta,s)=\begin{cases}2\sqrt{r^2-s^2}&\vert s\vert\le r\cr 0&\vert s\vert\gt r\end{cases}
$$

한 방향 $\theta$ 에서 $s$ 만 움직이면 물체를 그 방향으로 비춘 그림자 하나가 나온다. 방향마다 그림자가 하나씩 있고, 그림자를 모두 모은 것이 Radon 변환이다. 원판처럼 돌려도 같은 물체는 모든 방향의 그림자가 같다. 그림자를 $s$ 에 대해 적분하면 $\int\_{-r}^{r}2\sqrt{r^2-s^2}\thinspace ds=\pi r^2$ 으로 원판의 넓이가 되는데, 이것은 어느 방향의 그림자에서나 $f$ 의 전체 적분이 나온다는 사실의 한 예다.

# 정의

## 평면의 직선과 변환

단위원 위의 점 $\theta\in S^1$ 과 실수 $s$ 에 대해 $x\cdot\theta=s$ 인 점 $x\in\mathbb R^2$ 들은 직선 하나를 이룬다[^2]. $\theta$ 는 직선의 법선 방향이고 $s$ 는 원점에서 직선까지의 부호 있는 거리다. $(\theta,s)$ 와 $(-\theta,-s)$ 는 같은 직선이다.

빨리 감소하는 평면 위의 함수 $f$ 의 Radon 변환은 다음과 같다[^2]. 여기서 $\theta^\perp$ 는 $\theta$ 를 $90^\circ$ 돌린 단위벡터이고, 적분은 직선 위의 길이에 대한 적분이다.

$$
Rf(\theta,s)=\int\_{x\cdot\theta=s}f(x)\thinspace dx=\int\_{-\infty}^{\infty}f(s\theta+t\theta^\perp)\thinspace dt
$$

직관 절의 원판에서 $s\theta+t\theta^\perp$ 가 원판 안에 있는 것은 $s^2+t^2\le r^2$ 일 때이므로, 적분이 그 $t$ 구간의 길이 $2\sqrt{r^2-s^2}$ 이다.

## 고차원

$\mathbb R^n$ 에서는 직선 대신 초평면 $x\cdot\theta=s$ 위에서 적분하고, $\theta$ 는 단위구 $S^{n-1}$ 위를 움직인다[^1]. 적분은 초평면 위의 Euclid 측도에 대한 것이다.

## 역사영

$\theta$ 와 $s$ 의 함수 $g$ 에 대해 다음 연산을 **역사영(back-projection)** 이라 한다[^2].

$$
R^\sharp g(x)=\int\_{S^{n-1}}g(\theta,x\cdot\theta)\thinspace d\theta
$$

$R^\sharp g(x)$ 는 점 $x$ 를 지나는 초평면 전체에 걸쳐 $g$ 를 평균한 값이다. 다음이 성립하므로 $R^\sharp$ 는 $R$ 의 쌍대 연산자다[^2].

$$
\int\_{S^{n-1}}\int\_{\mathbb R}Rf\cdot g\thinspace ds\thinspace d\theta=\int\_{\mathbb R^n}f\cdot R^\sharp g\thinspace dx
$$

# 성질

## 사영 단면 정리

Fourier 변환을 $\hat f(\xi)=\int\_{\mathbb R^n}f(x)e^{-ix\cdot\xi}dx$ 로 두고, $\theta$ 를 고정한 $Rf(\theta,\cdot)$ 의 1 차원 Fourier 변환을 $s$ 에 대해 잡는다. 다음이 **사영 단면 정리(projection-slice theorem)** 다[^2].

$$
\widehat{Rf}(\theta,\sigma)=\hat f(\sigma\theta)\qquad(\sigma\in\mathbb R)
$$

한 방향의 그림자를 1 차원 Fourier 변환하면, $f$ 의 $n$ 차원 Fourier 변환을 원점을 지나는 $\theta$ 방향 직선으로 자른 단면이 나온다. 증명의 요지. 안쪽 적분에서는 $s=x\cdot\theta$ 이므로, 초평면마다의 적분을 $s$ 에 대해 다시 적분하면 $\mathbb R^n$ 전체의 적분이 된다.

$$
\int\_{\mathbb R}e^{-is\sigma}\int\_{x\cdot\theta=s}f(x)\thinspace dx\thinspace ds=\int\_{\mathbb R^n}f(x)e^{-i\sigma x\cdot\theta}dx=\hat f(\sigma\theta)
$$

$\sigma=0$ 이면 $\int Rf(\theta,s)\thinspace ds=\hat f(0)=\int f$ 로, 직관 절의 원판에서 본 넓이가 이것이다.

## 역변환

모든 방향의 그림자를 알면 사영 단면 정리로 $\hat f$ 가 원점을 지나는 모든 직선 위에서 정해지고, Fourier 반전으로 $f$ 가 나온다. 이것을 식으로 적으면 다음과 같다. $I^\alpha$ 를 Fourier 변환에 $\vert\xi\vert^{-\alpha}$ 를 곱하는 연산자(Riesz 퍼텐셜)라 하면, $g=Rf$ 에 대해 다음이 성립한다[^2]. 여기서 $I^{1-n}$ 은 변수 $s$ 에만 작용한다.

$$
f=\frac12(2\pi)^{1-n}R^\sharp I^{1-n}g
$$

$n=2$ 이면 $I^{-1}$ 은 $s$ 에 대한 Fourier 변환에 $\vert\sigma\vert$ 를 곱하는 필터다. 그림자마다 이 필터를 건 뒤 역사영하는 계산이 **걸러낸 역사영(filtered back-projection)** 이다[^3]. Beckmann 은 반원만 도는 역사영 $B$ 로 다음처럼 적는다[^3]. 여기서 $\mathcal F^{-1}$ 은 $\sigma$ 에 대한 1 차원 역 Fourier 변환이다.

$$
Bg(x)=\frac1\pi\int\_0^\pi g(\theta,x\cdot\theta)\thinspace d\theta,\qquad f=\frac12B\big(\mathcal F^{-1}\lbrack\vert\sigma\vert\thinspace\widehat{Rf}\rbrack\big)
$$

$g(-\theta,-s)=g(\theta,s)$ 라서 단위원 전체를 도는 $R^\sharp$ 는 $2\pi B$ 이고, 두 식은 같다.

## 홀수 차원과 짝수 차원

$n$ 이 홀수이면 $I^{1-n}=(-\Delta)^{(n-1)/2}$ 이 미분 연산자이고, 역변환이 국소적이다[^2]. 점 $x$ 의 값을 정하는 데 $x$ 근처를 지나는 초평면의 적분만 있으면 된다. $n=3$ 이면 다음과 같다[^2]. 여기서 $\Delta$ 는 [Laplace 연산자](laplace-operator.md)다.

$$
f(x)=-\frac1{8\pi^2}\Delta\int\_{S^2}g(\theta,x\cdot\theta)\thinspace d\theta
$$

$n$ 이 짝수이면 $\vert\sigma\vert^{n-1}$ 에 부호 함수가 남아 [Hilbert 변환](hilbert-transform.md)이 들어가고, Hilbert 변환은 국소 연산자가 아니다[^2]. 그래서 평면에서는 한 점의 값을 정하는 데 멀리 있는 직선의 적분까지 필요하다.

## 단사성과 지지 정리

Radon 변환은 빨리 감소하는 매끄러운 함수의 Schwartz 공간 위에서 단사이다[^1]. 더 강한 사실로 **지지 정리(support theorem)** 가 있다. 연속함수 $f$ 가 모든 $k$ 에서 $\vert x\vert^kf(x)$ 가 유계이고, 원점에서 거리 $A$ 보다 먼 모든 초평면에서 $Rf=0$ 이면, $\vert x\vert\gt A$ 에서 $f=0$ 이다[^1]. 큰 공 밖을 지나는 적분만 재어도 그 밖의 $f$ 가 정해진다는 뜻이다.

# 활용

- 컴퓨터 단층 촬영. 환자를 여러 방향에서 비춰 얻은 그림자들이 단면 밀도의 Radon 변환이고, 걸러낸 역사영으로 단면 영상을 되찾는다[^3]. 이 분야의 수학은 Natterer 의 책에 정리되어 있다[^7].
- 변환의 역사. Radon 은 1917 년 논문에서 적분값에서 함수를 되찾는 문제를 풀었다[^4]. 이 논문은 1986 년에 영어로 번역되었다[^5].

[^1]: S. Helgason, *The Radon Transform*, 2nd ed., Birkhäuser (1999), ISBN 978-0-8176-4109-2, https://math.mit.edu/~helgason/Radonbook.pdf
[^2]: C. Stolk, "The Radon transform", 강의 노트, Amsterdam 대학(2014), https://staff.fnwi.uva.nl/c.c.stolk/FourierAnalysis2013/notes_Radon1.pdf
[^3]: M. Beckmann, "Computer Tomography", 강의 노트, arXiv:2312.02393.
[^4]: J. Radon, "Über die Bestimmung von Funktionen durch ihre Integralwerte längs gewisser Mannigfaltigkeiten", *Berichte über die Verhandlungen der Königlich-Sächsischen Akademie der Wissenschaften zu Leipzig, Mathematisch-Physische Klasse* 69 (1917), 262–277.
[^5]: J. Radon, P. C. Parks(번역), "On the determination of functions from their integral values along certain manifolds", *IEEE Transactions on Medical Imaging* 5 (1986), no. 4, 170–176, DOI 10.1109/TMI.1986.4307775.
[^6]: The Nobel Prize in Physiology or Medicine 1979, Allan M. Cormack, Godfrey N. Hounsfield, https://www.nobelprize.org/prizes/medicine/1979/summary/
[^7]: F. Natterer, *The Mathematics of Computerized Tomography*, SIAM (2001), ISBN 978-0-89871-493-7.

# 연관 문서

## 선수지식

- [Fourier 변환](fourier-transform.md)

## 더 알아보기

- [Funk 변환](funk-transform.md)

#analysis #signal_processing #measure_theory
