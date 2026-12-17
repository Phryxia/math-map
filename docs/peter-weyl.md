# Peter–Weyl 정리

# 개요

**Peter–Weyl 정리(Peter–Weyl theorem)** 는 원이나 회전군처럼 콤팩트한 연속 대칭군 위의 함수를 그 군의 기본 대칭 패턴들로 분해하는 정리다. 원 위의 주기함수는 [Fourier 급수](fourier-series.md)로 $e^{in\theta}$ 의 합이 되고 구면 위의 함수는 [구면조화함수](spherical-harmonics.md)의 합이 되는데, 두 전개가 왜 같은 꼴인지는 각 경우의 계산만으로 드러나지 않는다. 이 정리는 콤팩트 [Lie 군](lie-groups.md) 위의 제곱적분 함수 공간이 기약표현의 [행렬](matrices.md)계수들로 직교분해됨을 보여, 두 전개를 한 정리의 특수한 경우로 얻는다.

# 직관

유한군에서 임의의 내적 $\langle\cdot,\cdot\rangle_0$ 을 군 평균으로 대칭화하면 불변 내적이 나온다. 군 평균은 $\langle gu,gv\rangle_0$ 을 모든 $g\in G$ 에 대해 더해 $\lvert G\rvert$ 로 나눈 값이다. 그러면 표현이 유니터리가 되고 부분표현의 직교보공간이 다시 부분표현이므로 완전가약성이 따라온다. 콤팩트 군에서는 이 합을 Haar 적분 $\int_G\langle gu,gv\rangle_0\thinspace dg$ 로 바꾼다. 평균이 정의되려면 측도의 전체 질량이 유한해야 하고, [콤팩트성](compactness.md)이 그 조건을 준다. $G=\mathbb R$ 에서는 전체 질량이 무한이어서 이 논법이 무너지고, 유니터리 표현이 직합이 아니라 직적분으로 분해되어 [연속 스펙트럼](bounded-operators.md)이 나온다.

콤팩트 Lie 군에서 이 적분에 쓰는 불변 [측도](measure.md)가 [Haar 측도](haar-measure.md)이고, 함수들은 [Hilbert 공간](hilbert-spaces.md) $L^2(G)$ 의 원소로 다룬다.

표현 $\rho:G\to\mathrm{GL}(V)$ 와 기저를 고정하면 함수 $\rho_{ij}(g)$ 가 나오고 이것이 행렬계수다. $G=S^1$ 이고 $\rho_n(\theta)=e^{in\theta}$ 이면 행렬계수가 $e^{in\theta}$ 자신이므로, Fourier 급수는 모든 $L^2$ 함수가 행렬계수의 급수라는 진술이다. $S^1$ 의 기약표현은 $\rho_n$ 들뿐이고 모두 1 차원이다.

회전군에서는 차원이 $2l+1$ 인 기약표현마다 행렬계수가 $(2l+1)^2$ 개 나오고, 이것들이 Fourier 급수의 $e^{in\theta}$ 와 같은 역할을 한다. 유한군에서도 기약표현마다 $(\dim V_i)^2$ 개의 행렬계수가 나오고, 그 개수를 모든 기약표현에 걸쳐 더하면 $\lvert G\rvert$ 가 된다.

# 정의

## Haar 측도

국소 콤팩트 [위상군](topological-groups.md) $G$ 위의 Radon 측도 가운데 왼쪽 평행이동에 대해 불변인 것, 곧 다음 등식을 만족하는 것을 **Haar 측도(Haar measure)** 라 한다.

$$
\int_Gf(hg)\thinspace dg=\int_Gf(g)\thinspace dg
$$

이 등식은 모든 $h\in G$ 에 대해 성립해야 한다. $G$ 가 콤팩트이면 $\int_G1\thinspace dg=1$ 로 정규화한다.

- 유한군에서는 각 점에 $1/\lvert G\rvert$ 를 주는 측도다.
- $S^1$ 에서는 $d\theta/2\pi$ 다.

## 행렬계수와 지표

유한차원 표현 $(\rho,V)$ 와 기저를 고정해 얻는 함수, 곧 $\rho(g)$ 의 $(i,j)$ 성분 $\rho_{ij}(g)$ 를 **행렬계수(matrix coefficient)** 라 하고, $\chi_\rho(g)=\mathrm{tr}\rho(g)$ 를 **지표(character)** 라 한다. 켤레불변인 함수를 **류함수(class function)** 라 한다.

- $S^1$ 의 $\rho_n(\theta)=e^{in\theta}$ 는 행렬계수와 지표가 모두 $e^{in\theta}$ 다.
- $\mathrm{SU}(2)$ 의 표준 2 차원 표현에서 $g=\mathrm{diag}(e^{i\theta},e^{-i\theta})$ 의 지표는 $2\cos\theta$ 이고, 지표는 켤레불변이므로 류함수다.

# 성질

## Haar 측도의 존재와 직교관계

국소 콤팩트 위상군에는 Haar 측도가 상수배를 빼고 유일하게 존재한다. $G$ 가 콤팩트이면 Haar 측도는 유한이고 오른쪽 불변이기도 하다(유니모듈러, unimodular). 기약표현의 지표는 콤팩트 군에서도 유한군과 같은 다음 직교관계를 만족한다.

$$
\int_G\chi_i(g)\overline{\chi_j(g)}\thinspace dg=\delta_{ij}
$$

## 정리의 세 형태

콤팩트 군 $G$ 에 대해 다음 세 형태가 성립한다.

- 대수적 형태. 모든 기약 유니터리 표현은 유한차원이고, 동형류가 가산개다. 모든 유니터리 표현은 기약표현의 Hilbert 직합이다.
- 해석적 형태. 행렬계수들이 $C(G)$ 에서 균등노름으로 조밀하고, $L^2(G)$ 의 정규직교기저를 이룬다. 곧 $L^2(G)$ 는 다음 두 식이 말하는 분해를 갖는다.

$$
\begin{gathered}
L^2(G)=\widehat{\bigoplus}\thinspace\mathrm{End}(V_i) \cr
\dim\mathrm{End}(V_i)=(\dim V_i)^2
\end{gathered}
$$

직합은 기약표현의 동형류 $i\in\hat G$ 전체에 걸치고, 모자는 Hilbert 공간으로 완비화한 것을 뜻한다.

- 구조적 형태. $G$ 가 콤팩트 Lie 군이면 충실한 유한차원 표현이 존재한다. 곧 모든 콤팩트 Lie 군은 어떤 $\mathrm U(n)$ 의 닫힌 부분군이다.

세 번째 항목에 따라 추상적으로 주어진 콤팩트 Lie 군을 언제나 행렬군으로 다룰 수 있다.

지표는 류함수 공간 $L^2(G)^G$ 의 정규직교기저를 이룬다. 유한군에서 기약표현의 개수가 [켤레류](conjugacy-classes.md)의 개수와 같았던 사실이 여기에 대응한다.

## 고전적 특수 경우

| G | 기약표현 | Peter–Weyl 분해 |
|---|---|---|
| $S^1$ | 1 차원의 $e^{in\theta}$ | Fourier 급수 |
| $\mathrm{SU}(2)$ | 스핀 $j$ 의 $(2j+1)$ 차원 | Wigner $D$ 함수 전개 |
| $\mathrm{SO}(3)$ | 정수 스핀 $\ell$ 의 $(2\ell+1)$ 차원 | 구면조화함수 전개 |
| 유한군 $G$ | $V_i$ | 정칙표현 분해 |

$\mathrm{SO}(3)$ 의 경우 $L^2(S^2)=L^2(\mathrm{SO}(3)/\mathrm{SO}(2))$ 이므로 $\mathrm{SO}(2)$ 불변 벡터만 남고, 각 $\ell$ 에서 1 차원씩 기여해 모든 $\ell$ 에 걸친 $V_\ell$ 의 직합이 된다. 구면조화함수 $Y_\ell^m$ 이 정확히 그 기저다.

## 콤팩트가 아닌 군

콤팩트성을 버리면 결론이 바뀐다.

- $\mathbb R$ 이나 $\mathbb R^n$ 에서는 기약표현이 1 차원 지표 $e^{i\xi x}$ 이지만 $L^2$ 분해가 직합이 아니라 직적분이다. 이것이 [Fourier 변환](fourier-transform.md)이다.
- 반단순 실 Lie 군: 기약 유니터리 표현이 무한차원이고, [Plancherel 측도](plancherel-measure.md)로 직적분 분해가 주어진다. Harish-Chandra 의 이론이 이것을 다룬다.
- 산술 몫 $\Gamma\backslash G$ 에서는 이산 스펙트럼과 연속 스펙트럼으로 나뉘고, 이산 부분이 자기동형 형식이다. [Langlands 강령](langlands-program.md)이 여기서 시작한다.

콤팩트 군에서는 $L^2(G)$ 에 작용하는 [합성곱](convolution.md) 작용소가 [콤팩트 작용소](compact-operators.md)이고, [스펙트럼 정리](spectral-theorem.md)가 적용되어 스펙트럼이 전부 이산이다.

# 활용

## 비가환 Fourier 해석

군 위의 함수를 기약표현으로 전개하는 것이 비가환 Fourier 변환이고, 그 변환은 다음 식이다.

$$
\hat f(\rho)=\int_Gf(g)\rho(g)^{-1}dg\in\mathrm{End}(V_\rho)
$$

합성곱이 행렬곱이 되므로 군 구조를 가진 데이터의 합성곱을 블록 대각화할 수 있다. 회전군 위의 상관 계산과 회전 동변 신경망의 구현이 이 변환을 쓴다.

## 양자역학의 각운동량

회전 대칭을 가진 Hamiltonian 의 고유공간은 $\mathrm{SO}(3)$ 의 표현이다. Peter–Weyl 분해가 상태공간을 각운동량 $\ell$ 별로 쪼개고 축퇴도 $2\ell+1$ 을 준다. 두 입자를 합칠 때의 Clebsch–Gordan 계수는 지표의 내적으로 계산된다.

## 극대 원환면과 Weyl 지표 공식

콤팩트 연결 Lie 군에서는 모든 원소가 극대 원환면 $T$ 의 켤레에 들어가므로 류함수가 $T$ 위의 [Weyl 군](weyl-groups.md) 불변 함수로 결정된다. 지표 계산이 [근계](root-systems.md) 위의 유한합으로 내려오고 [Weyl 지표 공식](weyl-character-formula.md)이 명시적인 답을 준다. $\mathrm{SU}(2)$ 에서는 $\chi_n(\theta)=\sin((n+1)\theta)/\sin\theta$ 다.

# 연관 문서

## 선수지식

- [군의 표현](group-representations.md)
- [Lie 군](lie-groups.md)
- [Haar 측도](haar-measure.md)
- [Hilbert 공간](hilbert-spaces.md)

## 더 알아보기

- [Weyl 지표 공식](weyl-character-formula.md)
- [구면조화함수](spherical-harmonics.md)
- [Weil 표현](weil-representation.md)

#functional_analysis #group_theory #analysis
