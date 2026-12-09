# Beurling 변환

# 개요

**Beurling 변환(Beurling transform)** 은 평면 위의 함수에서 켤레 복소 방향의 도함수 $\partial\_{\bar z}u$ 만 알 때 복소 방향의 도함수 $\partial\_zu$ 를 계산하는 적분변환이다. 평면의 도형을 조금씩 찌그러뜨리는 사상을 찾을 때, 찌그러지는 정도는 두 도함수의 비 $\partial\_{\bar z}f/\partial\_zf$ 로 주어지고 사상은 아직 모른다. Beurling 변환은 한 도함수를 다른 도함수로 바꿔 이 문제를 미지함수 하나의 적분방정식으로 만든다.

# 직관

$\partial\_z=\tfrac12(\partial\_x-i\partial\_y)$, $\partial\_{\bar z}=\tfrac12(\partial\_x+i\partial\_y)$ 로 둔다. [Fourier 변환](fourier-transform.md)에서 $\partial\_x$ 는 $2\pi i\xi\_1$ 을, $\partial\_y$ 는 $2\pi i\xi\_2$ 를 곱하는 연산이다. 그래서 $\zeta=\xi\_1+i\xi\_2$ 로 두면 $\partial\_{\bar z}$ 는 $\pi i\zeta$ 를, $\partial\_z$ 는 $\pi i\bar\zeta$ 를 곱한다.

$\partial\_{\bar z}u$ 의 Fourier 변환에 $\bar\zeta/\zeta$ 를 곱하면 $\partial\_zu$ 의 Fourier 변환이 나온다. $\vert\bar\zeta/\zeta\vert=1$ 이므로 이 곱셈은 함수의 $L^2$ 노름을 바꾸지 않는다. 이 곱셈이 Beurling 변환이다. [Hilbert 변환](hilbert-transform.md)이 실직선에서 $-i\thinspace\mathrm{sgn}\thinspace\xi$ 를 곱하는 것과 같은 꼴이다.

# 정의

$f\in L^p(\mathbb C)$ $(1\lt p\lt\infty)$ 의 Beurling 변환 $S$ 는 다음 주값 적분이다. $dA$ 는 평면의 넓이 측도다.

$$
Sf(z)=-\frac1\pi\lim_{\varepsilon\to 0}\int_{\vert z-w\vert\gt\varepsilon}\frac{f(w)}{(z-w)^2}\thinspace dA(w)
$$

Fourier 변환으로는 $\widehat{Sf}(\zeta)=(\bar\zeta/\zeta)\hat f(\zeta)$ 다. 다음 적분을 **Cauchy 변환(Cauchy transform)** 이라 한다.

$$
Cf(z)=\frac1\pi\int\_{\mathbb C}\frac{f(w)}{z-w}\thinspace dA(w)
$$

$f$ 가 콤팩트 지지 매끄러운 함수이면 $\partial\_{\bar z}Cf=f$ 이고 $\partial\_zCf=Sf$ 다. 직관 절의 관계 $S(\partial\_{\bar z}u)=\partial\_zu$ 가 $u=Cf$ 인 경우다.

# 성질

## L² 위의 유니터리

곱하는 함수 $\bar\zeta/\zeta$ 의 절댓값이 $1$ 이므로 $S$ 는 $L^2$ 의 유니터리 작용소이고, $S^{-1}=S^\ast$ 는 $\zeta/\bar\zeta$ 를 곱한다. 핵 $-1/(\pi z^2)$ 은 차수 $-2$ 의 동차함수이고 단위원 위 평균이 $0$ 이므로 [Calderón–Zygmund 이론](calderon-zygmund-theory.md)의 핵이다. 따라서 $1\lt p\lt\infty$ 에서 $S$ 는 $L^p$ 유계다.

## Lᵖ 노름

$p^\ast=\max(p,\thinspace p/(p-1))$ 로 두면 $\Vert S\Vert\_p\ge p^\ast-1$ 이다. $\Vert S\Vert\_p=p^\ast-1$ 이라는 진술을 **Iwaniec 추측(Iwaniec's conjecture)** 이라 한다[^1]. 위쪽으로는 $\Vert S\Vert\_p\le 2(p^\ast-1)$ 이 [Burkholder 함수](burkholder-function.md)로 증명되었다[^2]. $S$ 를 [Brown 운동](brownian-motion.md)의 martingale 변환의 조건부 기댓값으로 적고 Burkholder 부등식을 쓰는 것이 증명의 요지다.

$\Vert S\Vert\_2=1$ 이고 [Riesz–Thorin 정리](riesz-thorin.md)로 $p\mapsto\Vert S\Vert\_p$ 가 $p=2$ 근처에서 연속이므로, $0\le k\lt 1$ 마다 $k\Vert S\Vert\_p\lt 1$ 인 $p\gt 2$ 가 있다.

## Beltrami 방정식의 풀이

$\Vert\mu\Vert\_\infty\le k\lt 1$ 인 가측 함수 $\mu$ 에 대해 Beltrami 방정식(Beltrami equation) $f\_{\bar z}=\mu f\_z$ 의 해를 $f=z+Ch$ 꼴로 찾는다. $f\_{\bar z}=h$, $f\_z=1+Sh$ 이므로 방정식은 다음과 같다.

$$
h=\mu+\mu Sh
$$

$k\Vert S\Vert\_p\lt 1$ 인 $p\gt 2$ 를 잡으면 $h\mapsto\mu Sh$ 의 $L^p$ 노름이 $1$ 보다 작으므로 Neumann 급수 $h=\sum\_{n\ge 0}(\mu S)^n\mu$ 가 수렴한다. 지지가 콤팩트한 $\mu$ 에서 이 $h$ 로 만든 $f$ 가 [준등각 사상](quasiconformal-maps.md)의 가측 Riemann 사상 정리의 해다[^3].

# 활용

- 준등각 사상. 가측 Riemann 사상 정리의 증명과 준등각 사상의 도함수가 $L^p$ $(p\gt 2)$ 에 드는 적분가능성 정리가 위의 Neumann 급수에서 나온다.
- [Dolbeault–Grothendieck 보조정리](dolbeault-grothendieck-lemma.md). $\bar\partial u=f$ 의 평면 해가 Cauchy 변환이고, 그 $z$ 도함수의 크기를 Beurling 변환의 $L^p$ 유계성으로 잰다.

[^1]: T. Iwaniec, "Extremal inequalities in Sobolev spaces and quasiconformal mappings", *Zeitschrift für Analysis und ihre Anwendungen* 1 (1982), 1–16.
[^2]: R. Bañuelos, P. J. Méndez-Hernández, "Space-time Brownian motion and the Beurling–Ahlfors transform", *Indiana University Mathematics Journal* 52 (2003), 981–990.
[^3]: K. Astala, T. Iwaniec, G. Martin, *Elliptic Partial Differential Equations and Quasiconformal Mappings in the Plane*, Princeton University Press, 2009, 4 장과 5 장.

# 연관 문서

## 선수지식

- [Calderón–Zygmund 이론](calderon-zygmund-theory.md)

## 더 알아보기

아직 연결한 문서가 없다.

#analysis #complex_analysis #functional_analysis
