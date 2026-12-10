# 차등 종속

# 개요

**차등 종속(differential subordination)** 은 한 martingale 의 걸음마다의 변화가 다른 martingale 의 같은 걸음의 변화보다 크지 않다는 관계다. 동전 두 개를 따로 던져 한 사람은 첫 동전으로, 다른 사람은 둘째 동전으로 $\pm 1$ 을 얻으면 둘째 사람의 손익은 첫째 사람의 손익에 부호를 붙여 만든 것이 아니지만 걸음마다의 크기는 같다.

[Burkholder 함수](burkholder-function.md)의 논법은 걸음의 크기만 비교하므로, 이런 쌍에서도 둘째 손익의 $L^p$ 노름이 첫째의 $p^\ast-1$ 배 이하라는 결론이 그대로 나온다.

# 직관

동전 두 개 $\xi_k$, $\eta_k$ 를 걸음마다 독립으로 던지고 $f_n=\sum_{k\le n}\xi_k$, $g_n=\sum_{k\le n}\eta_k$ 로 둔다. 여과는 두 동전의 결과로 정한다. $g$ 의 걸음 $\eta_k$ 는 $k-1$ 걸음까지의 정보로 정한 수에 $\xi_k$ 를 곱한 꼴이 아니므로, $g$ 는 $f$ 의 martingale 변환이 아니다.

Burkholder 함수 문서의 변환 부등식 증명은 셋째 조건에 $h=d_k$, $k=H_kd_k$ 를 넣고, $\vert k\vert\le\vert h\vert$ 와 두 증분의 조건부 평균이 $0$ 이라는 것만 썼다. 위의 쌍도 $\vert\eta_k\vert\le\vert\xi_k\vert$ 이고 두 증분의 조건부 평균이 $0$ 이므로 같은 증명이 그대로 성립한다.

# 정의

## 이산 시간

같은 여과에 적합한 실숫값 martingale $f$, $g$ 의 증분을 $d_k=f_k-f_{k-1}$, $e_k=g_k-g_{k-1}$ 이라 한다. 모든 $k\ge 0$ 에서 거의 확실하게 $\vert e_k\vert\le\vert d_k\vert$ 이면 $g$ 가 $f$ 에 **차등 종속(differentially subordinate)** 이라 한다. $k=0$ 에서는 $e_0=g_0$, $d_0=f_0$ 로 읽는다.

예측 가능한 $\vert H_k\vert\le 1$ 로 만든 변환 $g=H\cdot f$ 는 차등 종속이다. 직관 절의 $g$ 는 차등 종속이지만 변환이 아니다.

## 연속 시간

연속 경로를 갖는 실숫값 martingale $X$, $Y$ 에 대해 $\vert Y_0\vert\le\vert X_0\vert$ 이고 $t\mapsto\langle X\rangle_t-\langle Y\rangle_t$ 가 감소하지 않으면 $Y$ 가 $X$ 에 차등 종속이라 한다. 여기에 $\langle X,Y\rangle=0$ 이면 두 martingale 이 **직교(orthogonal)** 한다고 한다. [Brown 운동](brownian-motion.md) 두 개 $W^1,W^2$ 가 독립이면 $Y=W^2$ 는 $X=W^1$ 에 차등 종속이고 직교한다.

# 성질

## Burkholder 부등식

정리(Burkholder)[^1]. $g$ 가 $f$ 에 차등 종속이고 $1\lt p\lt\infty$ 이면 다음이 성립하고, 상수는 더 줄일 수 없다.

$$
\Vert g_n\Vert_p\le(p^\ast-1)\Vert f_n\Vert_p,\qquad p^\ast=\max\Bigl\lbrace p,\frac{p}{p-1}\Bigr\rbrace
$$

증명은 직관 절에서 본 대로 Burkholder 함수의 셋째 조건에 $(h,k)=(d_k,e_k)$ 를 넣는다. $f$, $g$ 가 [Hilbert 공간](hilbert-spaces.md) 값이어도 같은 상수로 성립한다[^1]. 연속 시간에서는 Itô 공식으로 같은 논법을 쓴다.

## 직교 martingale

정리(Bañuelos–Wang)[^2]. 연속 경로의 실숫값 martingale $Y$ 가 $X$ 에 차등 종속이고 둘이 직교하면 다음이 성립하고, 상수는 더 줄일 수 없다.

$$
\Vert Y\Vert_p\le\cot\Bigl(\frac{\pi}{2p^\ast}\Bigr)\Vert X\Vert_p
$$

$p=2$ 에서는 두 상수가 모두 $1$ 이다. $p\ne 2$ 에서는 $\cot(\pi/(2p^\ast))\lt p^\ast-1$ 이어서, 직교 조건이 상수를 줄인다.

# 활용

- [Hilbert 변환](hilbert-transform.md)과 Riesz 변환(Riesz transform). 조화함수 쪽에서 Brown 운동을 따라가면 함수와 그 켤레 함수가 직교하는 차등 종속 쌍이 되고, Bañuelos–Wang 부등식에서 Riesz 변환의 $L^p$ 노름이 $\cot(\pi/(2p^\ast))$ 이하라는 것이 나온다[^2]. 이 값은 Hilbert 변환의 노름인 Pichorides 상수와 같다.
- [Beurling 변환](beurling-transform.md). Beurling 변환을 Brown 운동의 martingale 의 조건부 기댓값으로 적을 때 생기는 쌍이 차등 종속이어서, Burkholder 부등식으로 $L^p$ 노름의 상한이 나온다[^2].
- 벡터값 martingale. Hilbert 공간 값에서도 상수가 같으므로, 성분이 여럿인 확률적분의 비교에 좌표를 나누지 않고 쓴다.

[^1]: D. L. Burkholder, "Explorations in martingale theory and its applications", École d'Été de Probabilités de Saint-Flour XIX—1989, Lecture Notes in Mathematics 1464, Springer (1991), 1–66.
[^2]: R. Bañuelos, G. Wang, "Sharp inequalities for martingales with applications to the Beurling–Ahlfors and Riesz transforms", Duke Mathematical Journal 80 (1995), 575–600.

# 연관 문서

## 선수지식

- [Burkholder 함수](burkholder-function.md)

## 더 알아보기

아직 연결한 문서가 없다.

#probability #analysis #functional_analysis
