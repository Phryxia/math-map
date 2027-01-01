# 구면 코사인 변환

# 개요

**구면 코사인 변환(spherical cosine transform)** 은 단위구면 위의 함수 $f$ 를 받아, 방향 $u$ 마다 $\vert u\cdot v\vert$ 를 가중치로 $f$ 를 적분한 값을 주는 변환이다[^1]. 여러 방향의 선분을 Minkowski 합으로 모으면 둥근 볼록체가 생긴다. 거꾸로 볼록체 하나를 받아 그것이 어떤 방향 분포의 선분에서 왔는지 묻는 문제를 생각하자. 그런 볼록체의 지지함수는 선분 분포의 구면 코사인 변환이고, 그래서 볼록체가 선분 분포를 정한다[^4][^5]. [Funk 변환](funk-transform.md)처럼 [구면조화함수](spherical-harmonics.md)마다 수를 곱하는 작용소여서, 차수마다 나눗셈을 하면 분포를 되찾는다.

# 직관

단위벡터 $v$ 로 만든 선분 $\lbrack -v,v\rbrack$ 에서 방향 $u$ 로 가장 멀리 뻗은 거리는 $\vert u\cdot v\vert$ 다. 곧 $\vert u\cdot v\vert$ 는 이 선분의 **지지함수(support function)** $h(u)=\max\_{x}\thinspace u\cdot x$ 이다[^5]. 지지함수는 [혼합부피](mixed-volumes.md) 문서의 Minkowski 합에서 더해지므로, 선분 $\lbrack -v\_i,v\_i\rbrack$ 여럿을 더한 볼록체의 지지함수는 $\sum\_i\vert u\cdot v\_i\vert$ 다.

좌표축 방향의 선분 셋을 더하면 정육면체 $\lbrack -1,1\rbrack^3$ 이 되고, 지지함수는 $\vert u\_1\vert+\vert u\_2\vert+\vert u\_3\vert$ 다. 선분의 방향을 구면 전체에 고르게 퍼뜨리면 합이 적분이 되고, 회전하지 않는 분포이므로 그 값은 $u$ 와 상관없는 상수다. 지지함수가 상수인 볼록체는 공이다.

이제 $S^2$ 위에서 $f(x,y,z)=3z^2-1$ 을 보자. 북극 $u=(0,0,1)$ 에서는 $\vert u\cdot v\vert=\vert z\vert$ 다. 구면을 높이 $z$ 와 경도 $\varphi$ 로 적으면 넓이 요소가 $d\sigma=dz\thinspace d\varphi$ 이므로 다음과 같다.

$$
\int_{S^2}\vert z\vert(3z^2-1)\thinspace d\sigma=2\pi\int_{-1}^{1}\vert z\vert(3z^2-1)\thinspace dz=4\pi\Big(\frac34-\frac12\Big)=\pi
$$

북극에서 $f$ 의 값은 $2$ 이므로 변환이 값을 $\tfrac\pi2$ 배로 바꿨다. $f$ 는 차수 $2$ 의 구면조화함수이고, 성질 절에서 보듯 차수 $2$ 인 구면조화함수는 모두 같은 수 $\tfrac\pi2$ 를 곱받는다. 상수함수 $1$ 은 $2\pi\int\_{-1}^1\vert z\vert\thinspace dz=2\pi$ 로 간다.

홀함수 $g=z$ 는 $v$ 와 $-v$ 에서 값의 부호가 반대인데 $\vert u\cdot v\vert$ 는 두 점에서 같으므로, 적분이 $0$ 이다.

# 정의

$S^{n-1}$ 을 $\mathbb R^n$ 의 단위구면, $\sigma$ 를 그 위의 표면측도(surface measure), $u\cdot v$ 를 표준 내적이라 하자. $S^{n-1}$ 위의 연속함수 $f$ 의 구면 코사인 변환은 다음과 같다[^1][^2].

$$
Cf(u)=\int_{S^{n-1}}\vert u\cdot v\vert\thinspace f(v)\thinspace d\sigma(v),\qquad u\in S^{n-1}
$$

핵 $\vert u\cdot v\vert$ 는 두 단위벡터가 이루는 각의 코사인의 절댓값이다. $S^{n-1}$ 위의 유한 양측도 $\mu$ 에도 같은 식으로 $C\mu(u)=\int\vert u\cdot v\vert\thinspace d\mu(v)$ 를 정의한다[^4]. 확률측도 $\sigma/\sigma(S^{n-1})$ 로 적분하는 규약도 있고, 그때는 아래의 곱하는 수가 모두 $\sigma(S^{n-1})$ 로 나뉜다[^3]. $Cf(-u)=Cf(u)$ 이므로 $Cf$ 는 언제나 짝함수다.

유한 개 선분의 Minkowski 합을 **조노토프(zonotope)** 라 하고, Hausdorff 거리(Hausdorff metric)로 조노토프의 극한이 되는 볼록체를 **조노이드(zonoid)** 라 한다[^5]. 직관 절의 정육면체는 조노토프이고, 공은 다면체가 아니므로 조노토프가 아니지만 조노이드다[^8]. 정팔면체는 원점 대칭이지만 조노이드가 아니다[^8].

# 성질

## 핵과 단사성

$\vert u\cdot v\vert$ 가 $v$ 에 대해 짝함수이므로 홀함수는 모두 $0$ 으로 간다. 그래서 $C$ 는 짝함수 위에서 보는 변환이다[^3]. 매끄러운 짝함수의 공간 위에서 $C$ 는 그 공간 자신으로 가는 연속 전단사다[^4]. 측도에서도 같아서, $\mu(-A)=\mu(A)$ 인 짝측도 위에서 $C$ 는 단사다[^5].

## 구면조화함수 위의 작용

$C$ 는 회전과 가환하므로 차수 $\ell$ 인 구면조화함수 $Y\_\ell$ 에 수 $c\_{n,\ell}$ 을 곱한다. 홀수 $\ell$ 에서 $c\_{n,\ell}=0$ 이다. $\kappa\_{n-1}$ 을 $\mathbb R^{n-1}$ 단위공의 부피라 하면 $c\_{n,0}=2\kappa\_{n-1}$ 이고, $\ell\ge 2$ 인 짝수에서 다음과 같다[^2]. 여기서 $(-1)!!=1$ 로 둔다.

$$
c_{n,\ell}=(-1)^{(\ell-2)/2}\thinspace 2\kappa_{n-1}\frac{(\ell-3)!!\thinspace(n-1)!!}{(\ell+n-1)!!}
$$

$n=3$ 이면 $\kappa\_2=\pi$ 이므로 $c\_{3,0}=2\pi$, $c\_{3,2}=\tfrac\pi2$, $c\_{3,4}=-\tfrac\pi{12}$ 이다. 직관 절에서 직접 계산한 두 값이 앞의 둘이다. 짝수 차수의 곱하는 수가 $0$ 이 아니라는 데서도 짝함수 위의 단사성이 보인다.

## Funk 변환과의 관계

$S^2$ 의 [Laplace–Beltrami 연산자](laplace-beltrami-operator.md) $\Delta\_{S^2}$ 는 $\Delta\_{S^2}Y\_\ell=-\ell(\ell+1)Y\_\ell$ 을 만족한다. $2-\ell(\ell+1)=-(\ell-1)(\ell+2)$ 이고 $(\ell-1)\cdot(\ell-3)!!=(\ell-1)!!$, $(\ell+2)!!=(\ell+2)\cdot\ell!!$ 이므로, 짝수 $\ell\ge 2$ 에서 다음이 나온다.

$$
\big(2-\ell(\ell+1)\big)c_{3,\ell}=-(\ell-1)(\ell+2)(-1)^{(\ell-2)/2}\frac{4\pi\thinspace(\ell-3)!!}{(\ell+2)!!}=4\pi(-1)^{\ell/2}\frac{(\ell-1)!!}{\ell!!}
$$

오른쪽은 Funk 변환 문서의 곱하는 수 $P\_\ell(0)$ 의 $4\pi$ 배다. 여기서 $P\_\ell$ 은 [Legendre 다항식](legendre-polynomials.md)이다. $\ell=0$ 에서도 $2\cdot 2\pi=4\pi$ 로 맞고, 홀수 차수에서는 양쪽이 $0$ 이다. 그래서 $S^2$ 위의 매끄러운 함수 $f$ 에 대해 다음이 성립한다. $F$ 는 Funk 변환 문서처럼 대원 위의 평균이다.

$$
(\Delta_{S^2}+2)\thinspace Cf=4\pi\thinspace Ff
$$

$C$ 는 $Y\_\ell$ 에 대략 $\ell^{-5/2}$ 크기의 수를 곱하고 Funk 변환은 $\ell^{-1/2}$ 크기의 수를 곱한다. 그 사이의 $\ell^2$ 배 차이를 2계 미분 작용소 $\Delta\_{S^2}+2$ 가 메운다. 일반 차원에서는 핵을 $\vert u\cdot v\vert^\lambda$ 로 바꾼 변환족에서 $\lambda\to -1$ 의 극한이 Funk 변환의 상수배이고[^1], 이 족은 $\lambda$ 와 $\lambda+2$ 의 변환을 $\Delta\_S$ 로 잇는 항등식을 만족한다[^3]. 위 식은 그 항등식에 $n=3$, $\lambda=-1$ 을 넣은 것과 같다.

## 조노이드와 생성측도

원점 대칭인 볼록체 $K$ 가 조노이드인 것은, $S^{n-1}$ 위의 짝인 양측도 $\mu$ 가 있어 지지함수가 $h\_K=C\mu$ 로 적히는 것과 같다[^8]. 짝측도 위의 단사성으로 그런 $\mu$ 는 하나뿐이다[^5].

직관 절의 정육면체에서 $\mu$ 는 $\pm e\_1,\pm e\_2,\pm e\_3$ 에 질량 $\tfrac12$ 씩을 둔 측도다. 실제로 다음과 같다.

$$
\int\vert u\cdot v\vert\thinspace d\mu(v)=\sum_{i=1}^3\Big(\tfrac12\vert u_i\vert+\tfrac12\vert -u_i\vert\Big)=\sum_{i=1}^3\vert u_i\vert
$$

$\mu=\sigma$ 이면 $h\_K=C1=2\kappa\_{n-1}$ 이 상수이므로 $K$ 는 반지름 $2\kappa\_{n-1}$ 인 공이다. 조노이드의 정의에 지지함수를 $\tfrac12\int\vert u\cdot v\vert\thinspace d\mu(v)$ 로 적는 규약도 있고, 그때 측도는 두 배가 된다[^6].

## Cauchy 사영 공식과 사영체

볼록체 $K$ 의 **표면적측도(surface area measure)** $\sigma\_K$ 는 $S^{n-1}$ 의 Borel 집합 $A$ 에, 바깥 법선이 $A$ 에 드는 경계 부분의 $(n-1)$ 차원 넓이를 주는 측도다. 단위벡터 $\xi$ 에 수직인 초평면 $\xi^\perp$ 로 $K$ 를 정사영한 그림자를 $P\_{\xi^\perp}K$ 라 하면, 그 넓이는 다음 Cauchy 사영 공식(Cauchy's projection formula)으로 주어진다[^6].

$$
\mathrm{vol}\_{n-1}(P_{\xi^\perp}K)=\frac12\int_{S^{n-1}}\vert\xi\cdot\theta\vert\thinspace d\sigma_K(\theta)=\frac12\thinspace C\sigma_K(\xi)
$$

정육면체 $\lbrack -1,1\rbrack^3$ 에서 $\sigma\_K$ 는 $\pm e\_i$ 마다 넓이 $4$ 인 면 하나씩을 준다. $\xi=e\_3$ 이면 오른쪽은 $\tfrac12(4+4)=4$ 이고, 정육면체를 $xy$ 평면에 비춘 정사각형 $\lbrack -1,1\rbrack^2$ 의 넓이와 같다.

$\xi\mapsto\mathrm{vol}\_{n-1}(P\_{\xi^\perp}K)$ 를 지지함수로 갖는 볼록체를 $K$ 의 **사영체(projection body)** $\Pi K$ 라 한다[^6]. Cauchy 공식에서 $h\_{\Pi K}$ 가 양측도 $\tfrac12\sigma\_K$ 의 코사인 변환이므로, 사영체는 조노이드다[^6].

## Shephard 문제

원점 대칭인 두 볼록체 $K,L$ 에서 모든 방향의 그림자가 $K$ 쪽이 작거나 같으면 부피도 $K$ 쪽이 작거나 같은지를 묻는 문제를 **Shephard 문제(Shephard problem)** 라 한다. 1964 년에 제기되었고 곧 Petty 와 Schneider 가 풀었으며, 답은 평면에서만 긍정이다[^7]. 그림자가 더 큰 쪽 $L$ 이 사영체이면 어떤 $K$ 에 대해서도 답이 긍정이다[^7].

# 활용

- 볼록기하. 사영체가 조노이드라는 사실에서 그림자 넓이로 볼록체를 견주는 문제가 코사인 변환의 문제로 바뀐다[^6][^7].
- 확률. 확률벡터 $X$ 에 대해 지지함수가 $\tfrac12\mathbb E\vert\langle v,X\rangle\vert$ 인 조노이드 $K(X)$ 를 둔다. $X$ 가 $m$ 차원 표준정규 벡터이면 $K(X)$ 는 반지름 $(2\pi)^{-1/2}$ 인 공이다[^5]. Breiding, Bürgisser, Lerario, Mathis 는 이런 조노이드로 혼합부피와 무작위 행렬식을 함께 다룬다[^5].

[^1]: G. Ólafsson, A. Pasquale, B. Rubin, "Analytic and Group-Theoretic Aspects of the Cosine Transform", arXiv:1209.1822.
[^2]: C. Reuter, "Local fixed point results for centroid body operators", arXiv:2312.10574.
[^3]: B. Rubin, "The Fourier transform approach to inversion of λ-cosine and Funk transforms on the unit sphere", arXiv:2005.03607.
[^4]: Y. Lonke, "A characterization of zonoids", arXiv:2010.03853.
[^5]: P. Breiding, P. Bürgisser, A. Lerario, L. Mathis, "The zonoid algebra, generalized mixed volumes, and random determinants", arXiv:2109.14996.
[^6]: A. Giannopoulos, A. Koldobsky, P. Valettas, "Inequalities for the surface area of projections of convex bodies", arXiv:1601.05600.
[^7]: A. Koldobsky, "Stability in the Busemann-Petty and Shephard problems", arXiv:1101.3600.
[^8]: Wikipedia, "Zonoid", https://en.wikipedia.org/wiki/Zonoid

# 연관 문서

## 선수지식

- [Funk 변환](funk-transform.md)
- [혼합부피](mixed-volumes.md)

## 더 알아보기

아직 연결한 문서가 없다.

#analysis #measure_theory
