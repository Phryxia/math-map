# 절대합 작용소

# 개요

**절대합 작용소(absolutely summing operator)** 는 순서를 어떻게 바꿔도 수렴하는 벡터 급수를, 항의 길이의 합까지 유한한 급수로 바꾸는 작용소다. 실수 급수에서는 순서를 바꿔도 수렴하는 급수가 곧 절댓값의 합이 유한한 급수이지만, 무한차원 공간에서 $e_n/n$ 을 더한 급수는 순서를 바꿔도 수렴하면서 길이 $1/n$ 의 합은 발산한다.

절대합 작용소는 이 두 수렴의 차이를 메우는 작용소를 모으고, Pietsch 분해 정리로 그런 작용소가 모두 연속함수 공간에서 $L^p$ 공간으로 가는 포함사상을 거친다는 것을 보인다.

# 직관

$\ell^2$ 의 표준 기저 $e_1,e_2,\dots$ 에 대해 $x_i=e_i/i$ 로 둔다. 항들이 서로 직교하므로 어떤 순서로 더해도 부분합의 노름 제곱은 $1/i^2$ 들의 부분합이고, 급수는 순서와 무관하게 수렴한다. 반면 처음 $N$ 개 항의 길이의 합은 $1/i$ 을 $i\le N$ 에 걸쳐 더한 값이어서 $N$ 과 함께 발산한다.

순서를 바꿔도 수렴하는 정도는 길이 대신 한 방향의 성분을 보고 잰다. 단위벡터 $y$ 방향의 성분 합은 [Cauchy–Schwarz 부등식](cauchy-schwarz.md)으로 다음 부등식처럼 $N$ 과 무관하게 막힌다. 앞의 두 합은 $i\le N$ 에, 괄호 안의 합은 모든 $i$ 에 걸친다.

$$
\sum\vert\langle y,x_i\rangle\vert=\sum\frac{\vert y_i\vert}{i}\le\Bigl(\sum\frac{1}{i^2}\Bigr)^{1/2}=\frac{\pi}{\sqrt 6}
$$

항등사상은 어느 방향으로 재도 작은 이 급수를 길이의 합이 발산하는 급수로 보낸다. $e_n$ 을 $e_n/n$ 으로 보내는 대각작용소 $D$ 를 먼저 적용하면 $\Vert Dx_i\Vert=1/i^2$ 이어서 길이의 합이 유한해진다. 항등사상과 달리 $D$ 는 성분 합으로 잰 크기를 길이의 합으로 잰 크기로 바꿀 때 상수배 이상 키우지 않는다.

# 정의

## 약한 합과 p 합 작용소

$X,Y$ 는 [Banach 공간](banach-spaces.md)이고 $1\le p\lt\infty$ 다. $X$ 의 유한 벡터 모임 $x_1,\dots,x_N$ 에 대해 다음 값을 **약한 $p$ 노름(weak p-norm)** 이라 한다. 합은 $i=1,\dots,N$ 에 걸친다.

$$
w_p(x_1,\dots,x_N)=\sup_{\Vert x^\ast\Vert\le 1}\Bigl(\sum\vert x^\ast(x_i)\vert^p\Bigr)^{1/p}
$$

상한은 [쌍대 공간](dual-space.md)의 단위구 위에서 잡는다. [유계 작용소](bounded-operators.md) $T:X\to Y$ 에 대해 상수 $C$ 가 있어 모든 유한 모임에서 다음 부등식이 성립하면 $T$ 를 **$p$ 합 작용소(p-summing operator)** 라 한다. 합은 $i=1,\dots,N$ 에 걸친다.

$$
\Bigl(\sum\Vert Tx_i\Vert^p\Bigr)^{1/p}\le C\thinspace w_p(x_1,\dots,x_N)
$$

가장 작은 $C$ 를 $\pi_p(T)$ 로 쓴다. $1$ 합 작용소를 절대합 작용소라 한다. 직관 절에서 $w_1(x_1,\dots,x_N)\le\pi/\sqrt 6$ 이고 길이의 합이 발산하므로 $\ell^2$ 의 항등사상은 절대합 작용소가 아니다.

## 급수로 쓴 정의

$T$ 가 절대합 작용소일 필요충분조건은, 순서를 어떻게 바꿔도 수렴하는 $X$ 의 모든 급수에서 항 $x_n$ 의 상 $Tx_n$ 의 길이의 합이 유한한 것이다. 순서를 바꿔도 수렴하는 급수는 모든 $x^\ast$ 에서 $\vert x^\ast(x_n)\vert$ 들의 합이 유한하므로, 부분 모임의 약한 $1$ 노름이 고르게 막힌다.

# 성질

## 포함관계

$p\lt q$ 이면 $p$ 합 작용소는 $q$ 합 작용소이고 $\pi_q(T)\le\pi_p(T)$ 다[^1]. $x_n^\ast\otimes y_n$ 들의 합으로 적힌 [핵 작용소](nuclear-operators.md) $T$ 는 절대합 작용소이고 $\pi_1(T)\le\nu(T)$ 다. $\Vert Tx_i\Vert$ 가 $\vert x_n^\ast(x_i)\vert\Vert y_n\Vert$ 들의 합 이하라는 부등식을 $i$ 에 대해 더하고 순서를 바꾸면 된다.

## Pietsch 분해 정리

Pietsch 분해 정리는 $T:X\to Y$ 가 $p$ 합 작용소일 필요충분조건이 다음 조건이라는 것이다[^2]. 쌍대 공간의 단위구 $B_{X^\ast}$ 위에 약 $\ast$ 위상의 정칙 Borel 확률측도 $\mu$ 가 있어 모든 $x\in X$ 에서 다음 부등식이 성립한다.

$$
\Vert Tx\Vert\le\pi_p(T)\Bigl(\int_{B_{X^\ast}}\vert x^\ast(x)\vert^p\thinspace d\mu(x^\ast)\Bigr)^{1/p}
$$

증명은 유한 모임마다 $B_{X^\ast}$ 위의 연속함수를 하나씩 만드는 데서 시작한다. 이 함수는 $\pi_p(T)^p\vert x^\ast(x_i)\vert^p$ 들의 합에서 $\Vert Tx_i\Vert^p$ 들의 합을 뺀 것이다. 이 함수들이 이루는 볼록 집합은 음의 값만 갖는 함수의 열린 볼록 집합과 겹치지 않는다. [Hahn–Banach 정리](hahn-banach-theorem.md)로 둘을 가르는 범함수를 잡으면 Riesz 표현으로 측도 $\mu$ 가 나온다.

$x$ 를 함수 $x^\ast\mapsto x^\ast(x)$ 로 보면 위 부등식은 $T$ 가 $X\to C(B_{X^\ast})\to L^p(\mu)\to Y$ 로 분해된다는 뜻이다. 가운데 사상은 연속함수를 $L^p(\mu)$ 의 원소로 보내는 포함사상이다.

## 콤팩트성과 약수렴

$p$ 합 작용소는 약하게 수렴하는 열을 노름으로 수렴하는 열로 보내고, 약콤팩트 작용소다[^1]. 약하게 $0$ 으로 가는 열은 유계이고 각 $x^\ast$ 에서 $x^\ast(x_n)\to 0$ 이므로, Pietsch 부등식의 적분이 유계 수렴 정리로 $0$ 으로 간다. 반사 공간에서 나가는 $p$ 합 작용소는 [콤팩트 작용소](compact-operators.md)다.

## Hilbert 공간의 경우

[Hilbert 공간](hilbert-spaces.md) 사이의 작용소에서는 $1\le p\lt\infty$ 인 모든 $p$ 합 작용소가 Hilbert–Schmidt 작용소(Hilbert–Schmidt operator)와 같고, $\pi_2(T)$ 는 Hilbert–Schmidt 노름이다[^1]. 직관 절의 $D$ 는 특이값이 $1/n$ 이고 $1/n^2$ 들의 합이 유한하므로 Hilbert–Schmidt 작용소이고 절대합 작용소다. $\ell^2_n$ 의 항등사상은 $\pi_2=\sqrt n$ 이다.

## Dvoretzky–Rogers 정리

Dvoretzky–Rogers 정리는 Banach 공간 $X$ 의 항등사상이 절대합 작용소일 필요충분조건이 $X$ 가 유한차원인 것이라는 정리다[^3]. 따라서 무한차원 Banach 공간에는 순서를 바꿔도 수렴하면서 길이의 합이 발산하는 급수가 반드시 있다.

유한차원이면 노름이 모두 동치이므로 실수 급수의 사실로 돌아간다. 반대로 항등사상이 절대합 작용소이면 앞 절에 따라 항등사상이 약콤팩트이므로 단위구의 모든 열이 약수렴하는 부분열을 갖고, 그 부분열은 노름으로도 수렴한다. 단위구가 노름 콤팩트이므로 $X$ 는 유한차원이다.

## Grothendieck 정리

Grothendieck 정리에 따르면 $L^1(\mu)$ 에서 Hilbert 공간으로 가는 모든 유계 작용소 $T$ 는 절대합 작용소이고 $\pi_1(T)\le K_G\Vert T\Vert$ 다[^4]. $K_G$ 는 [Grothendieck 부등식](grothendieck-inequality.md)의 상수다.

$L^1$ 의 유한 모임에 대한 약한 $1$ 노름은 부호를 골라 더한 합의 최댓값이고, Hilbert 공간 쪽의 길이의 합은 단위벡터와 내적해 더한 합의 최댓값이다. 두 최댓값의 비가 $K_G$ 이하라는 것이 Grothendieck 부등식이다.

# 활용

- 작용소 아이디얼. $p$ 합 작용소 전체는 유계 작용소를 앞뒤로 곱해도 닫혀 있고 $\pi_p(ATB)\le\Vert A\Vert\pi_p(T)\Vert B\Vert$ 다. [Schatten 아이디얼](schatten-ideals.md)의 Hilbert–Schmidt 작용소를 Banach 공간으로 넓힌 아이디얼로 쓰인다.
- Banach 공간의 분류. $L^1$ 공간과 $C(K)$ 공간 사이의 작용소가 Hilbert 공간을 거치는지를 Grothendieck 정리와 Pietsch 분해로 판정하고, Lindenstrauss 와 Pełczyński 는 이것으로 $\mathcal L_p$ 공간의 이론을 세웠다[^4].
- 고윳값 분포. $p$ 합 작용소의 고윳값은 $\ell^{\max(p,2)}$ 에 든다[^1]. 이것이 [Johnson–König–Maurey–Retherford 고윳값 정리](jkmr-eigenvalue-theorem.md)다. 핵 작용소는 절대합 작용소이므로 Banach 공간 위의 핵 작용소의 고윳값이 제곱합을 갖는다는 것이 $p=1$ 인 경우로 나온다.

[^1]: J. Diestel, H. Jarchow, A. Tonge, *Absolutely Summing Operators*, Cambridge University Press (1995), 2 장, 4 장.

[^2]: A. Pietsch, "Absolut p-summierende Abbildungen in normierten Räumen", Studia Mathematica 28 (1967), 333–353.

[^3]: A. Dvoretzky, C. A. Rogers, "Absolute and unconditional convergence in normed linear spaces", Proceedings of the National Academy of Sciences 36 (1950), 192–197.

[^4]: J. Lindenstrauss, A. Pełczyński, "Absolutely summing operators in Lp-spaces and their applications", Studia Mathematica 29 (1968), 275–326.

# 연관 문서

## 선수지식

- [핵 작용소](nuclear-operators.md)
- [Grothendieck 부등식](grothendieck-inequality.md)

## 더 알아보기

- [Johnson–König–Maurey–Retherford 고윳값 정리](jkmr-eigenvalue-theorem.md)

#functional_analysis #analysis
