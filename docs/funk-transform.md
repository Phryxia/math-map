# Funk 변환

# 개요

**Funk 변환(Funk transform)** 은 단위구면 $S^2$ 위의 함수 $f$ 를 받아, 점 $\xi\in S^2$ 마다 $\xi$ 에 수직인 대원 위에서 $f$ 를 평균한 값을 주는 변환이다[^3]. Minkowski–Funk 변환, 구면 Radon 변환(spherical Radon transform)이라고도 한다[^3]. 구면 위의 양을 직접 재지 못하고 대원마다의 평균만 잴 수 있다고 하자. 확산 자기공명영상의 Q-ball 기법이 이런 처지에서 신경 섬유의 방향 분포를 얻는다[^8][^9]. [Radon 변환](radon-transform.md)이 평면의 직선마다 적분하듯 Funk 변환은 구면의 대원마다 적분하고, [구면조화함수](spherical-harmonics.md)로 풀면 역변환이 차수마다 나눗셈 하나가 된다.

# 직관

북극 $\xi=(0,0,1)$ 에 수직인 대원은 적도다. 함수 $f(x,y,z)=z^2-\tfrac13$ 을 보자. 적도에서는 $z=0$ 이라 $f=-\tfrac13$ 이고, 그 평균도 $-\tfrac13$ 이다. 그래서 $Ff(\xi)=-\tfrac13$ 인데, 북극에서 $f$ 의 값은 $\tfrac23$ 이다. 변환이 값을 $-\tfrac12$ 배로 바꾼 셈이다.

$\xi=(1,0,0)$ 에 수직인 대원은 $yz$ 평면의 원 $(0,\cos\omega,\sin\omega)$ 이다. 그 위에서 $z^2=\sin^2\omega$ 의 평균은 $\tfrac12$ 이므로 $Ff(\xi)=\tfrac12-\tfrac13=\tfrac16$ 이고, $f(\xi)=-\tfrac13$ 이다. 여기서도 $-\tfrac12$ 배다. 이 함수는 차수 $2$ 의 구면조화함수이고, 차수가 같은 구면조화함수는 모두 같은 수를 곱받는다.

함수 $g(x,y,z)=z$ 는 적도 위의 평균이 $0$ 이다. 일반적으로 $g(-x)=-g(x)$ 인 홀함수는 어느 대원에서나 마주 보는 두 점이 값을 지우므로 평균이 $0$ 이다. 그래서 Funk 변환으로는 홀함수를 볼 수 없다.

# 정의

$\xi\in S^2$ 에 수직인 두 단위벡터 $\mathbf e\_1(\xi),\mathbf e\_2(\xi)$ 를 서로 수직으로 고르면, $\xi$ 에 수직인 대원은 $\mathbf e\_1\cos\omega+\mathbf e\_2\sin\omega$ 로 적힌다. $S^2$ 위의 연속함수 $f$ 의 Funk 변환은 다음과 같다[^3].

$$
Ff(\xi)=\frac1{2\pi}\int\_0^{2\pi}f\big(\mathbf e\_1(\xi)\cos\omega+\mathbf e\_2(\xi)\sin\omega\big)\thinspace d\omega
$$

이 값은 $\mathbf e\_1,\mathbf e\_2$ 를 어떻게 골라도 같다. 고르는 방법이 바뀌면 $\omega$ 가 평행이동할 뿐이기 때문이다. 문헌에 따라 $\tfrac1{2\pi}$ 없이 대원 위의 적분으로 정의하기도 하고, 그때는 아래의 곱하는 수가 모두 $2\pi$ 배가 된다[^4]. 대원은 원점을 지나는 평면과 구면이 만나는 곳이므로, Funk 변환은 구면의 측지선 위의 평균이다[^3].

$Ff(\xi)$ 와 $Ff(-\xi)$ 는 같은 대원의 평균이므로 $Ff$ 는 언제나 짝함수다.

# 성질

## 핵과 단사성

Funk 변환은 홀함수를 모두 $0$ 으로 보내고, 연속인 짝함수의 모임 위에서는 단사이다[^2]. Helgason 은 이 사실을 Funk 가 Radon 의 1917 년 논문보다 앞서 보였다고 적는다. 원문은 "대칭인 함수는 대원 적분으로 정해진다" 는 꼴이다[^1].

## 구면조화함수 위의 작용

차수 $n$ 인 구면조화함수 $Y\_n$ 에 대해 다음이 성립한다[^3]. 여기서 $P\_n$ 은 [Legendre 다항식](legendre-polynomials.md)이다.

$$
FY\_n=P\_n(0)\thinspace Y\_n
$$

이것은 핵이 $\delta(\xi\cdot\eta)$ 인 회전불변 작용소에 구면조화함수 문서의 Funk–Hecke 정리를 쓴 것이다[^9]. $n$ 이 홀수이면 $P\_n$ 이 홀함수라 $P\_n(0)=0$ 이고, $n=2j$ 이면 다음과 같다[^3].

$$
P\_{2j}(0)=(-1)^j\frac{(2j-1)!!}{(2j)!!}
$$

$j=1$ 이면 $-\tfrac12$ 이고, 직관 절에서 본 배율이 이것이다. $j$ 가 커지면 $\vert P\_{2j}(0)\vert$ 는 $(2j+1)^{-1/2}$ 처럼 줄어든다[^3]. 짝수 차수에서 곱하는 수가 $0$ 이 아니므로, 짝함수를 구면조화함수로 전개한 뒤 차수마다 $P\_{2j}(0)$ 으로 나누면 역변환이 된다. 곱하는 수가 천천히 줄어들어, 높은 차수의 성분에 섞인 잡음은 역변환에서 $\sqrt{2j+1}$ 배쯤 커진다.

## 역변환 공식

짝함수 $f$ 는 다음 식으로 되찾는다. 적분은 $\theta\cdot\eta=0$ 근처에서 발산하므로 정칙화한 뜻으로 읽는다[^3].

$$
f(\theta)=-\frac1{4\pi}\int\_{S^2}\frac{Ff(\eta)}{(\theta\cdot\eta)^2}\thinspace d\eta
$$

Helgason 은 대원 평균을 다시 점마다 모은 쌍대 변환과 Abel 적분방정식을 거친 다른 꼴의 역변환을 준다[^1]. Funk 는 구면조화함수 전개와 Abel 적분방정식으로 가는 두 방법을 적었다[^5][^6].

## 폭과 둘레

볼록체를 $\omega$ 에 수직인 평면에 비춘 그림자의 둘레는 $\omega$ 에 수직인 대원 위에서 폭 함수를 적분한 값의 절반이다. 그래서 둘레 함수가 폭 함수의 Funk 변환의 상수배이고, 단사성에서 Minkowski 의 정리가 나온다. 모든 방향의 폭이 같은 볼록체와 모든 방향의 그림자 둘레가 같은 볼록체는 같은 것이다[^4].

같은 방법으로 Funk 는 원점을 중심으로 한 별 모양 입체에서, 원점을 지나는 모든 평면 단면의 넓이가 같고 입체가 원점에 대해 대칭이면 그 입체가 공임을 보였다[^7].

# 활용

- 확산 자기공명영상. Q-ball 기법은 구면 껍질 위에서 잰 확산 신호에 Funk 변환을 걸어 섬유 방향 분포 함수를 근사한다[^8]. Tuch 가 두 양의 관계를 보였고[^9], 구면조화함수로 풀면 차수마다 $P\_\ell(0)$ 을 곱하는 선형 계산이 된다[^9].
- 적분기하. Radon 의 1917 년 논문과 함께 Funk 의 결과가 적분기하의 출발점으로 꼽힌다[^1].

[^1]: S. Helgason, *The Radon Transform*, 2nd ed., Birkhäuser (1999), ISBN 978-0-8176-4109-2, 제2장 4.A 절, https://math.mit.edu/~helgason/Radonbook.pdf
[^2]: R. Aramyan, "Reconstruction of a function defined on a sphere using the Funk transform", arXiv:2411.05365.
[^3]: S. G. Kazantsev, "Funk-Minkowski transform and spherical convolution of Hilbert type in reconstructing functions on the sphere", arXiv:1806.06672.
[^4]: S. Dann, "On the Minkowski-Funk transform", arXiv:1003.5565.
[^5]: P. Funk, "Über Flächen mit lauter geschlossenen geodätischen Linien", *Mathematische Annalen* 74 (1913), 278–300, DOI 10.1007/BF01456044.
[^6]: B. Rubin, "Funk, cosine, and sine transforms on Stiefel and Grassmann manifolds", arXiv:1009.2184.
[^7]: E. L. Grinberg, E. T. Quinto, "Analytic continuation of convex bodies and Funk's characterization of the sphere", *Pacific Journal of Mathematics* 201 (2001), 309–322, DOI 10.2140/pjm.2001.201.309.
[^8]: D. S. Tuch, "Q-ball imaging", *Magnetic Resonance in Medicine* 52 (2004), 1358–1372, DOI 10.1002/mrm.20279.
[^9]: M. Descoteaux, E. Angelino, S. Fitzgibbons, R. Deriche, "A linear and regularized ODF estimation algorithm to recover multiple fibers in Q-Ball imaging", INRIA Research Report RR-5768 (2005), https://core.ac.uk/download/48357651.pdf

# 연관 문서

## 선수지식

- [Radon 변환](radon-transform.md)
- [구면조화함수](spherical-harmonics.md)

## 더 알아보기

- [구면 코사인 변환](spherical-cosine-transform.md)

#analysis #measure_theory #signal_processing
