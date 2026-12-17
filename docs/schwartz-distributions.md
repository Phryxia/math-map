# Schwartz 분포

# 개요

**Schwartz 분포(Schwartz distribution)** 는 함수를 점마다의 값 대신 매끄러운 함수와 곱해 적분한 값들로 보는 대상이다. 한 점에 질량 $1$ 이 몰린 막대의 밀도는 그 점에서 무한하고 나머지에서 $0$ 이어야 하므로 함수로 적을 수 없다. 이 밀도를 매끄러운 함수 $\varphi$ 마다 값 $\varphi(0)$ 을 주는 대응으로 보면 Dirac 델타라는 분포가 된다. 분포는 함수와 이런 대상을 한데 모아 미분이 항상 정의되게 한다.

# 직관

[Sobolev 공간](sobolev-spaces.md)에서 $\vert x\vert$ 의 약한 도함수를 함수 $g$ 로 얻었다. $g(x)$ 는 $x\gt 0$ 에서 $1$ , $x\lt 0$ 에서 $-1$ 이다. $g$ 를 같은 방식으로 한 번 더 미분한다.

$(-1,1)$ 의 양 끝에서 $0$ 인 매끄러운 $\varphi$ 에 대해 직접 계산하면 다음 등식이 나온다.

$$
\int_{-1}^{1}g\varphi'\thinspace dx=-\int_{-1}^{0}\varphi'\thinspace dx+\int_0^{1}\varphi'\thinspace dx=-2\varphi(0)
$$

약한 도함수의 정의는 이 값이 $-v\varphi$ 의 적분과 같은 $v$ 를 찾는 것이다. 그러니 모든 $\varphi$ 에서 $v\varphi$ 의 $(-1,1)$ 위 적분이 $2\varphi(0)$ 이어야 한다.

그런 $v$ 는 국소적분가능 함수(locally integrable function) 가운데 없다. $0$ 을 포함하지 않는 구간에서만 $0$ 이 아닌 $\varphi$ 를 넣으면 오른쪽이 $0$ 이므로 $v$ 가 $0$ 밖에서 거의 어디서나 $0$ 이고, 따라서 $v$ 가 거의 어디서나 $0$ 이다. 그러면 왼쪽이 항상 $0$ 인데 오른쪽은 $\varphi(0)\ne 0$ 에서 $0$ 이 아니다.

그래서 도함수를 함수로 두는 것을 그만둔다. $\varphi\mapsto 2\varphi(0)$ 이라는 대응 자체를 $g$ 의 도함수라 부른다. 이렇게 두면 미분을 $\varphi$ 쪽으로 넘기는 것만으로 정의가 끝나므로, 횟수에 제한 없이 미분할 수 있다.

# 정의

## 시험함수와 분포

열린집합 $U\subset\mathbb R^n$ 에 대해 $C_c^\infty(U)$ 를 $U$ 안의 어떤 콤팩트 집합 밖에서 $0$ 인 매끄러운 함수 전체라 하고, 그 원소를 **시험함수(test function)** 라 한다.

$\varphi(x)=e^{-1/(1-x^2)}$ ($\vert x\vert\lt 1$), $\varphi(x)=0$ ($\vert x\vert\ge 1$) 은 $C_c^\infty(\mathbb R)$ 의 원소다. 직관 절에서 $g\varphi'$ 를 적분할 때 넣은 함수가 이런 시험함수다.

선형범함수 $T:C_c^\infty(U)\to\mathbb R$ 가 **분포(distribution)** 라는 것은, 모든 콤팩트 $K\subset U$ 에 대해 상수 $C$ 와 정수 $m$ 이 있어 $K$ 안에서만 $0$ 이 아닌 모든 $\varphi$ 가 다음 부등식을 만족한다는 뜻이다.

$$
\vert T(\varphi)\vert\le C\sum\sup_{x\in K}\vert\partial^\alpha\varphi(x)\vert
$$

합은 $\vert\alpha\vert\le m$ 인 다중지표 $\alpha$ 에 걸친다. 분포 전체를 $\mathcal D'(U)$ 로 쓴다.

## 함수가 주는 분포

$u$ 가 $U$ 에서 국소적분가능하면 다음 범함수가 분포다.

$$
T_u(\varphi)=\int_U u\varphi\thinspace dx
$$

$m=0$ 과 $C=\int_K\vert u\vert\thinspace dx$ 로 위 조건을 만족한다. 직관 절의 $g$ 는 $\vert g\vert=1$ 이므로 $K\subset(-1,1)$ 마다 $C\le 2$ 로 충분하다.

## 분포의 도함수

분포 $T$ 와 다중지표(multi-index) $\alpha$ 에 대해 다음 식으로 $T$ 의 **분포 도함수(distributional derivative)** 를 정의한다.

$$
(\partial^\alpha T)(\varphi)=(-1)^{\vert\alpha\vert}T(\partial^\alpha\varphi)
$$

직관 절의 계산이 이 정의의 한 예이고, 다음 등식이 된다.

$$
(T_g)'(\varphi)=-T_g(\varphi')=-\int g\varphi'\thinspace dx=2\varphi(0)
$$

같은 계산으로 $(T_{\vert x\vert})'=T_g$ 다.

## Dirac 델타

점 $a\in U$ 에 대해 $\delta_a(\varphi)=\varphi(a)$ 로 두면 $m=0$, $C=1$ 로 조건을 만족하는 분포다. 이것을 점 $a$ 의 **Dirac 델타(Dirac delta)** 라 한다.

Heaviside 함수(Heaviside function)를 $x\ge 0$ 에서 $1$ , $x\lt 0$ 에서 $0$ 이라 하면 그 분포 도함수가 $\delta_0$ 이다. 직관 절의 $g$ 는 이 함수의 두 배에서 상수를 뺀 것이므로 도함수가 $2\delta_0$ 다.

# 성질

## 함수의 동일시

$T_u=T_w$ 인 것과 $u=w$ 가 거의 어디서나 성립하는 것이 동치다. 그래서 국소적분가능 함수를 분포의 일부로 본다.

## 연속성과 도함수

분포의 정의 조건은 $C_c^\infty(U)$ 에 귀납 극한 위상(inductive limit topology)을 주었을 때 $T$ 가 연속이라는 것과 동치다. $T$ 가 콤팩트 $K$ 에서 $C,m$ 으로 조건을 만족하면 $\partial^\alpha T$ 는 $C,m+\vert\alpha\vert$ 로 만족하므로 분포 도함수는 다시 분포이고, 미분 횟수에 제한이 없다.

## 미분과 극한의 교환

분포열 $T_j$ 가 모든 $\varphi$ 에서 $T_j(\varphi)\to T(\varphi)$ 이면 $T_j\to T$ 라 한다.

$T_j\to T$ 이면 모든 $\alpha$ 에서 $\partial^\alpha T_j\to\partial^\alpha T$ 다.

증명은 정의식의 오른쪽이 $T_j(\partial^\alpha\varphi)$ 라는 데서 시작한다. 그러면 $\partial^\alpha\varphi$ 도 시험함수이므로 수렴의 정의를 그 함수에 적용하면 된다. 함수의 수렴에서는 도함수의 수렴이 따라오지 않으므로, 이 교환은 분포로 옮긴 데서 나온다[^1].

## 곱셈의 제약

매끄러운 함수 $f$ 와 분포 $T$ 에 대해 $f\varphi$ 가 시험함수이므로 곱 $(fT)(\varphi)=T(f\varphi)$ 가 정의된다.

두 분포의 곱은 정의되지 않는다. $\delta_0$ 와 자신의 곱을 함수의 경우처럼 근사로 정의하려 하면, $\delta_0$ 에 수렴하는 두 함수열의 선택에 따라 값이 달라진다. Leibniz 규칙과 결합법칙을 함께 유지하는 곱이 없다는 것이 Schwartz 불가능성 정리(Schwartz impossibility theorem)다[^2].

## 완만 분포와 Fourier 변환

$\mathbb R^n$ 의 매끄러운 함수 $\varphi$ 가 급감소(rapidly decreasing)라는 것은 모든 $\alpha$ 와 모든 정수 $N$ 에서 $\vert x\vert^N\vert\partial^\alpha\varphi(x)\vert$ 가 유계라는 뜻이다. 급감소 함수 전체를 $\mathcal S$ , 그 위의 연속 선형범함수를 완만 분포(tempered distribution)라 하고 $\mathcal S'$ 로 쓴다. $e^{-x^2}$ 은 급감소 함수이고, $\delta_0$ 과 다항식은 완만 분포다.

[Fourier 변환](fourier-transform.md)이 $\mathcal S$ 의 선형 동형이고, $\widehat T(\varphi)=T(\widehat\varphi)$ 로 $\mathcal S'$ 로 확장된다.

증명은 $\mathcal S$ 에서 Fourier 변환이 미분을 곱셈으로 바꾼다는 데서 시작한다. 그러면 급감소성이 보존되고, 반전 공식이 역을 준다. 쌍대로 옮긴 정의는 $\mathcal S$ 위의 다음 곱셈 공식과 일치하므로 함수에 대한 변환의 확장이다.

$$
\int\widehat f g\thinspace dx=\int f\widehat g\thinspace dx
$$

$\delta_0$ 의 변환이 상수함수 $1$ 이고, 상수함수 $1$ 의 변환이 $\delta_0$ 의 상수배다[^1].

## Sobolev 공간과 비교

$W^{k,p}(U)$ 는 분포 가운데 $\vert\alpha\vert\le k$ 에서 $\partial^\alpha T$ 가 $L^p(U)$ 의 함수로 주어지는 것 전체다. 약한 도함수가 존재한다는 조건이 분포 도함수가 함수라는 조건과 같다.

$H^{-k}(U)$ 를 $H_0^k(U)$ 의 쌍대로 정의하면 그 원소가 분포이고, $L^2(U)$ 함수들의 $k$ 계 이하 분포 도함수의 합이 $H^{-k}(U)$ 의 원소다. $\delta_0$ 은 $n=1$ 에서 $H^{-s}$ 에 $s\gt 1/2$ 일 때 든다.

# 활용

- $-\Delta E=\delta_0$ 를 만족하는 분포 $E$ 를 기본해(fundamental solution)라 한다. 이 $E$ 를 찾으면 $-\Delta u=f$ 의 해가 $E$ 와 $f$ 의 [합성곱](convolution.md)으로 주어진다. [Dirichlet 문제](dirichlet-problem.md)의 고전적 해법에 나오는 핵이 이 $E$ 다.
- $e^{iax}$ 와 다항식은 적분가능하지도 제곱적분가능하지도 않지만 완만 분포이므로 변환이 정의된다. [Poisson 합 공식](poisson-summation.md)을 격자 위의 델타 분포의 변환으로 쓰면 양변이 한 등식이 된다.
- 국소 유한 Borel [측도](measure.md) $\mu$ 는 $\varphi\mapsto\int\varphi\thinspace d\mu$ 로 분포를 주고, 위 조건을 $m=0$ 으로 만족한다. $m=0$ 으로 만족하는 분포가 국소 유한 측도의 차로 표현된다.
- 편미분방정식의 양변을 분포의 등식으로 쓰면 미분가능성을 가정하지 않고 등식을 쓸 수 있다. 해가 실제로 매끄러운지는 정칙성 정리가 따로 답하고, Laplace 방정식의 경우가 [Weyl 보조정리](weyl-lemma.md)다.

[^1]: Lars Hörmander, *The Analysis of Linear Partial Differential Operators I*, 2판, Springer, 1990, 2 장과 7 장. 분포의 정의, 미분, 완만 분포의 Fourier 변환이 여기 있다.

[^2]: L. Schwartz, *Sur l'impossibilité de la multiplication des distributions*, C. R. Acad. Sci. Paris **239** (1954), 847–848.

# 연관 문서

## 선수지식

- [쌍대 공간](dual-space.md)
- [Sobolev 공간](sobolev-spaces.md)
- [Fourier 변환](fourier-transform.md)

## 더 알아보기

- [Weyl 보조정리](weyl-lemma.md)
- [Green 함수](greens-function.md)
- [Schwartz 핵 정리](schwartz-kernel-theorem.md)
- [타원형 정칙성](elliptic-regularity.md)
- [div–curl 보조정리](div-curl-lemma.md)

#functional_analysis #analysis #measure_theory
