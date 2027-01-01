# 구면조화함수

# 개요

**구면조화함수(spherical harmonics)** 는 구면 위의 함수를 원 위의 [Fourier 급수](fourier-series.md)처럼 전개하는 기저 함수들이다. 예로 지구 표면의 기온 분포를 위도와 경도의 함수로 적고, 그것을 몇 가지 기본 모양의 합으로 나타내려 한다. 구면조화함수는 회전하면 같은 차수의 것끼리만 섞이는 함수들을 차수 $\ell$ 마다 $2\ell+1$ 개씩 모아 이 전개를 준다.

# 직관

원 위의 함수는 $e^{in\theta}$ 로 전개된다. $e^{in\theta}$ 는 평면의 다항식 $(x+iy)^n$ 을 단위원에 제한한 함수이고, $(x+iy)^n$ 은 $\partial_x^2+\partial_y^2$ 를 걸면 $n(n-1)(x+iy)^{n-2}(1+i^2)=0$ 이 되는 $n$ 차 동차다항식이다. 구면에서도 같은 조건을 만족하는 다항식을 구면에 제한한 함수를 기저로 쓴다.

$\mathbb R^3$ 의 $\ell$ 차 동차다항식 가운데 $\Delta p=0$ 인 것을 조화다항식이라 하고, 이것을 단위구면에 제한한 함수가 구면조화함수다. $\ell$ 차 동차다항식의 공간은 $\binom{\ell+2}2$ 차원이고, $\Delta$ 가 이를 $\ell-2$ 차 동차다항식의 공간으로 보낸다. 이 사상이 전사이므로 그 핵 $\mathcal H_\ell$ 의 차원은 다음 값이다.

$$
\dim\mathcal H_\ell=\binom{\ell+2}2-\binom\ell2=2\ell+1
$$

그래서 차수 $\ell$ 의 구면조화함수의 공간은 $2\ell+1$ 차원이다.

동차다항식 전체를 구면에 제한하면 겹침이 생긴다. $x^2+y^2+z^2$ 이 구면에서 1 이므로 $r^2\cdot q$ 꼴은 $q$ 와 같은 함수다. 조화 조건이 이 잉여를 제거하고, $P_\ell=\mathcal H_\ell\oplus r^2P_{\ell-2}$ 가 그 분해다.

# 정의

## 조화다항식과 구면조화함수

**조화다항식(harmonic polynomial)** 은 [Laplace 연산자](laplace-operator.md) $\Delta=\partial_x^2+\partial_y^2+\partial_z^2$ 를 걸면 $0$ 이 되는 다항식이다. 차수 $\ell$ 의 **구면조화함수** 는 $\mathbb R^3$ 의 $\ell$ 차 동차 조화다항식을 단위구면 $S^2$ 에 제한한 함수이고, 그 공간을 $\mathcal H_\ell$ 이라 한다.

$\ell=0$ 이면 상수함수이고 $\ell=1$ 이면 $x,y,z$ 의 일차결합이다. $\ell=2$ 에서는 $xy$, $yz$, $zx$, $x^2-y^2$, $x^2+y^2-2z^2$ 의 일차결합이 $\mathcal H_2$ 를 이루고, $\Delta(x^2)=2$ 이므로 $x^2$ 은 조화다항식이 아니다. 세 경우의 차원은 $1,3,5$ 로 직관 절의 $2\ell+1$ 과 맞는다.

## 구면좌표의 기저

[구면좌표](spherical-coordinates.md) $(\theta,\varphi)$ 에서 $-\ell\le m\le\ell$ 인 정수 $m$ 마다 $Y_{\ell m}$ 을 다음 함수로 둔다.

$$
Y_{\ell m}(\theta,\varphi)=\sqrt{\frac{2\ell+1}{4\pi}\frac{(\ell-m)!}{(\ell+m)!}}\thickspace P_\ell^m(\cos\theta)\thinspace e^{im\varphi}
$$

$P_\ell^m$ 은 버금 Legendre 함수(associated Legendre function)다. 지수 $m$ 은 $z$ 축 둘레 회전에 대한 $\mathrm{SO}(2)$ 의 문자를 고른 것이다.

$\ell=0$ 이면 $Y_{00}=1/\sqrt{4\pi}$ 이다. $\ell=1$, $m=0$ 이면 $P_1^0(t)=t$ 이므로 $Y_{10}=\sqrt{3/(4\pi)}\thinspace\cos\theta$ 이고, 구면에서 $\cos\theta=z$ 이므로 앞 절의 $\ell=1$ 예 가운데 $z$ 의 상수배다.

# 성질

## 기저와 차원

$-\ell\le m\le\ell$ 인 $Y_{\ell m}$ 들은 $\mathcal H_\ell$ 의 정규직교기저이고, $2\ell+1$ 개의 $m$ 값이 $\mathcal H_\ell$ 의 차원을 채운다.

## 고윳값 방정식

구면조화함수는 구면 Laplace 작용소 $\Delta_{S^2}$ 의 다음 고윳값 방정식을 만족한다.

$$
\Delta_{S^2}Y_{\ell m}=-\ell(\ell+1)Y_{\ell m}
$$

$\mathbb R^3$ 에서 $\Delta=\partial_r^2+(2/r)\partial_r+r^{-2}\Delta_{S^2}$ 이므로, $p=r^\ell Y$ 에 $\Delta p=0$ 을 대입하면 $\Delta_{S^2}Y=-\ell(\ell+1)Y$ 가 나온다. 조화다항식이라는 대수적 조건과 Laplace 고유함수라는 해석적 조건이 같은 것이다.

## 덧셈정리

덧셈정리(addition theorem)는 다음 등식이다.

$$
\sum Y_{\ell m}(\hat x)\overline{Y_{\ell m}(\hat y)}=\frac{2\ell+1}{4\pi}P_\ell(\hat x\cdot\hat y)
$$

합은 $m=-\ell$ 부터 $\ell$ 까지에 걸친다. 좌변은 $\mathcal H_\ell$ 위로 가는 사영의 핵이고 우변은 두 방향의 내적에만 의존한다. 사영이 회전불변 작용소이므로 그 핵은 불변량 $\hat x\cdot\hat y$ 의 함수이고, 그 함수가 $\ell$ 번째 [Legendre 다항식](legendre-polynomials.md)이다.

## 기약성

회전은 $\Delta$ 와 교환하고 차수를 보존하므로 $\mathrm{SO}(3)$ 가 $\mathcal H_\ell$ 에 작용하고, 이 표현은 기약이다.

$\Delta_{S^2}$ 의 $-\ell(\ell+1)$ 고유공간이 $\mathcal H_\ell$ 이고, [고윳값](eigenvalues.md)이 서로 다르므로 고유공간끼리 직교한다.

구면 Laplace 작용소는 회전과 교환하므로 그 고유공간이 표현의 불변 부분공간이 되고, Schur 보조정리(Schur's lemma)로 표현을 기약 조각으로 나눈 분해와 맞물린다. 원에서 $\mathrm{SO}(2)$ 의 기약표현이 1 차원 문자 $e^{in\theta}$ 인 것과 같은 논리이고, 군이 비아벨이 되면서 조각의 차원이 $2\ell+1$ 로 커진다.

| | 원 S¹ | 구면 S² |
|---|---|---|
| 대칭군 | 아벨군 $\mathrm{SO}(2)$ | 비아벨군 $\mathrm{SO}(3)$ |
| 기약표현 | 1 차원인 $e^{in\theta}$ | $2\ell+1$ 차원인 $\mathcal H_\ell$ |
| Laplace 고윳값 | $-n^2$ | $-\ell(\ell+1)$ |
| 전개 | Fourier 급수 | 구면조화 전개 |

아벨군에서는 기약표현이 모두 1 차원이라 주파수마다 함수가 하나씩이다. 비아벨군에서는 같은 고윳값을 공유하는 함수가 여럿 묶이고 그 묶음이 표현의 단위다.

## 완비성과 근사

$L^2(S^2)$ 에 $\mathrm{SO}(3)$ 가 작용하고, 이 [Hilbert 공간](hilbert-spaces.md)이 [기약표현](group-representations.md) $\mathcal H_\ell$ 들의 다음 직교합으로 쪼개진다.

$$
L^2(S^2)=\widehat{\bigoplus}\thinspace\mathcal H_\ell
$$

직교합은 $\ell\ge0$ 전체에 걸치고, 모자 기호는 직교합을 완비화한다는 뜻이다. 각 조각의 차원은 $2\ell+1$ 이다.

$\lbrace Y_{\ell m}\rbrace$ 이 $L^2(S^2)$ 의 정규직교기저다. 다항식이 구면 위에서 조밀하다는 [Stone–Weierstrass 정리](stone-weierstrass.md)의 논증과 위의 분해를 합치면 나온다. 따라서 $L^2(S^2)$ 의 함수 $f$ 는 다음 전개를 갖는다.

$$
\begin{gathered}
f=\sum a_{\ell m}Y_{\ell m}\cr
a_{\ell m}=\int_{S^2}f\thinspace\overline{Y_{\ell m}}\thinspace d\sigma
\end{gathered}
$$

합은 $\ell\ge0$ 과 $-\ell\le m\le\ell$ 전체에 걸친다. $\Vert f\Vert^2$ 은 모든 $\vert a_{\ell m}\vert^2$ 의 합이다. $f$ 가 매끄러우면 계수가 빠르게 감소하므로 낮은 $\ell$ 만 남겨도 좋은 근사가 된다.

## 회전불변 작용소와 Funk–Hecke

회전과 교환하는 [유계 작용소](bounded-operators.md)는 각 $\mathcal H_\ell$ 에서 스칼라 $\lambda_\ell$ 배다. 특히 핵이 $k(\hat x\cdot\hat y)$ 꼴인 적분작용소에서 다음 두 등식이 성립한다.

$$
\begin{gathered}
\int_{S^2}k(\hat x\cdot\hat y)Y_{\ell m}(\hat y)\thinspace d\sigma(\hat y)=\lambda_\ell\thinspace Y_{\ell m}(\hat x)\cr
\lambda_\ell=2\pi\int_{-1}^1k(t)P_\ell(t)\thinspace dt
\end{gathered}
$$

이것이 Funk–Hecke 정리다. 구면 위의 [합성곱](convolution.md)이 $\ell$ 마다 하나의 곱셈으로 대각화된다는 뜻이며, 원에서 합성곱이 Fourier 계수의 곱이 되는 것의 구면판이다.

## SU(2) 와 반정수

$\mathrm{SU}(2)\to\mathrm{SO}(3)$ 는 핵이 $\lbrace\pm I\rbrace$ 인 이중덮개다. $\mathrm{SU}(2)$ 의 기약표현은 각 차원마다 하나씩, 곧 최고무게 $j=0,1/2,1,3/2,\dots$ 마다 $2j+1$ 차원짜리 [최고무게 가군](highest-weight-modules.md)이 있다.

이 가운데 $-I$ 가 자명하게 작용하는 것, 곧 $j$ 가 정수인 것만 $\mathrm{SO}(3)$ 의 표현으로 내려온다. 그것이 $\mathcal H_\ell$ 들이다. $j$ 가 반정수인 표현은 $\mathrm{SO}(3)$ 의 표현이 아니라 사영표현이고, 물리에서 스핀 $1/2$ 입자가 여기에 해당한다. 구면조화함수에 반정수 차수가 없는 것과 전자가 스피너인 것은 모두 $\pi_1(\mathrm{SO}(3))=\mathbb Z/2$ 에서 나온다.

## 고차원

$S^{n-1}$ 에서도 같은 구조가 성립한다. $\mathbb R^n$ 의 $\ell$ 차 조화다항식이 $\mathrm{SO}(n)$ 의 기약표현을 이루고, 그 차원은 다음 값이다.

$$
\binom{n+\ell-1}{\ell}-\binom{n+\ell-3}{\ell-2}
$$

Legendre 다항식 대신 Gegenbauer 다항식이 들어간다. $n=3$ 에서 위의 공식이 $2\ell+1$ 로 줄어든다.

# 활용

- **양자역학.** 수소 원자의 파동함수가 지름 부분과 각 부분으로 분리되고, 각 부분이 정확히 $Y_{\ell m}$ 이다. 궤도 각운동량의 양자수 $\ell,m$ 이 표현의 표지이며, $2\ell+1$ 겹 축퇴가 기약표현의 차원이다.
- **전자기학과 중력.** 다중극 전개가 구면조화 전개다. 지구 중력장과 자기장을 $\ell$ 별 계수로 기술하는 것이 표준이며, 위성 관측이 이 계수들을 측정한다.
- **우주론.** 우주 마이크로파 배경의 온도 요동을 $\ell$ 별 검정력 $C_\ell$ 로 요약한다. 회전불변성에서 $m$ 에 대한 정보가 통계적으로 무의미해지고 $\ell$ 마다 수 하나만 남는다.
- **컴퓨터 그래픽스.** 환경 조명을 낮은 차수 계수 몇 개로 압축하는 구면조화 조명이 실시간 렌더링의 표준 기법이다. 매끄러운 조명에서 계수가 빠르게 감소한다는 성질을 쓴다.
- **기하 딥러닝.** 구면 위의 데이터를 다루는 신경망에서 회전등변 층을 만들 때, $\ell$ 별 기약 성분과 Clebsch–Gordan 계수를 직접 쓴다. 분자 구조 예측 모형이 대표적인 사례다.

# 연관 문서

## 선수지식

- [군의 표현](group-representations.md)
- [Hilbert 공간](hilbert-spaces.md)
- [Peter–Weyl 정리](peter-weyl.md)

## 더 알아보기

- [구면 설계](spherical-designs.md)
- [Funk 변환](funk-transform.md)

#group_theory #analysis #functional_analysis
