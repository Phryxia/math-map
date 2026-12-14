# Tate 의 zeta 적분

# 개요

**Tate 의 zeta 적분(Tate's zeta integral)** 은 [수체](algebraic-number-fields.md)의 이델군 위에서 Schwartz–Bruhat 함수와 지표의 곱에 $\vert x\vert^s$ 를 붙여 적분한 것이다. Riemann 은 $\zeta(s)$ 의 함수방정식을 theta 함수 $\theta(t)=\sum_ne^{-\pi n^2t}$ 의 변환식 $\theta(1/t)=\sqrt t\thinspace\theta(t)$ 에서 끌어냈지만, 같은 계산을 수체 $K$ 의 $\zeta_K(s)$ 에 하려면 수체마다 격자와 단원군을 손으로 다뤄야 한다. Tate 의 zeta 적분은 $\zeta_K(s)$ 를 [아델](adeles.md) 위의 적분 하나로 쓰고, 함수방정식을 Poisson 합공식 하나로 증명한다.

# 직관

Riemann 의 완비 zeta 함수 $\Lambda(s)=\pi^{-s/2}\Gamma(s/2)\zeta(s)$ 는 $\Lambda(s)=\Lambda(1-s)$ 를 만족한다. 여기서 $\zeta(s)$ 의 Euler 인자 $(1-p^{-s})^{-1}$ 는 소수에서 오고 $\pi^{-s/2}\Gamma(s/2)$ 는 실수 위의 적분에서 오므로, 두 인자가 왜 한 식에 함께 있어야 하는지가 드러나지 않는다. 각 자리 $v$ 에서 국소 zeta 적분을 같은 모양으로 정의하고 자리마다 시험함수를 하나씩 고른다. 유한 자리에서는 정수환의 정의함수 $\mathbf 1_{\mathbb Z_p}$ 이고 무한 자리에서는 Gauss 함수 $e^{-\pi x^2}$ 로, 둘 다 그 자리의 덧셈 [Fourier 변환](fourier-transform.md)에 대해 자기쌍대인 함수다.

$$
Z_v(f_v,s)=\int_{K_v^\times}f_v(x)\thinspace\vert x\vert_v^{s}\thickspace d^\times x
$$

두 시험함수의 적분값이 각각 Euler 인자와 감마 인자다.

$$
\begin{aligned}
Z_p(\mathbf 1_{\mathbb Z_p},s)&=\sum_{n\ge0}p^{-ns}=\frac1{1-p^{-s}}\cr
Z_\infty(e^{-\pi x^2},s)&=2\int_0^\infty e^{-\pi x^2}x^{s}\frac{dx}{x}=\pi^{-s/2}\Gamma(s/2)
\end{aligned}
$$

모든 자리에서 곱하면 $\Lambda(s)=Z_\infty(e^{-\pi x^2},s)\prod_pZ_p(\mathbf 1_{\mathbb Z_p},s)$ 이다. 곧 $\Lambda(s)$ 는 아델 위의 함수 $f=e^{-\pi x_\infty^2}\prod_p\mathbf 1_{\mathbb Z_p}$ 를 이델 위에서 적분한 값 하나다. 이 적분에 아델의 Poisson 합공식을 쓰면 $\Lambda(s)=\Lambda(1-s)$ 가 나오고, 수체 $K$ 에서도 자리만 바꿔 같은 계산이 된다. 이 이델 위의 적분이 Tate 의 zeta 적분이고, Tate 의 1950 년 학위논문[^1]이 이 방법을 세웠다.

# 정의

## 가법 지표와 자기쌍대 측도

$\mathbb A_K$ 는 국소콤팩트 가법군이므로 [Pontryagin 쌍대](pontryagin-duality.md)를 갖는다. 자명하지 않은 연속 지표 $\psi\colon\mathbb A_K/K\to\mathbb C^\times$ 를 하나 고정하면 사상

$$
y\longmapsto\big(x\mapsto\psi(xy)\big)
$$

가 $\mathbb A_K$ 와 그 쌍대군 사이의 동형이 된다. 아델 환은 자기쌍대다. 게다가 $K$ 의 소멸자가 정확히 $K$ 자신이다. 이것이 $K$ 가 이산이고 몫이 콤팩트하다는 사실의 쌍대판이다.

Haar [측도](measure.md)는 Fourier 반전이 $\hat{\hat f}(x)=f(-x)$ 로 딱 떨어지도록 잡는다. 이 **자기쌍대 측도(self-dual measure)** 에서 $\mathrm{vol}(\mathbb A_K/K)=1$ 이고, 국소 성분으로 내려가면 유한 자리마다 $\mathrm{vol}(\mathcal O_v)=N\mathfrak d_v^{-1/2}$ 가 되어 차분 [아이디얼](ideals-quotient-rings.md)(different ideal) $\mathfrak d$ 의 노름, 곧 판별식의 제곱근이 나타난다.

## Schwartz–Bruhat 공간

적분에 넣을 시험함수의 공간은 국소적으로 조립한다.

$$
\mathcal S(\mathbb A_K)=\Big\lbrace\textstyle\sum_i\bigotimes_vf_{i,v}\thickspace:\thickspace f_v\in\mathcal S(K_v),\ \text{거의 모든 } v \text{ 에서 } f_v=\mathbf 1_{\mathcal O_v}\Big\rbrace
$$

무한 자리에서 $\mathcal S(K_v)$ 는 보통의 급감 매끄러운 함수, 유한 자리에서는 국소상수이고 콤팩트 받침인 함수다. 유한 자리의 "매끄러움" 은 국소상수성이다. 이 공간은 Fourier 변환에 대해 닫혀 있고, $\widehat{\mathbf 1_{\mathcal O_v}}=\mathbf 1_{\mathcal O_v}$ 가 거의 모든 자리에서 성립해 무한 곱이 유한 곱으로 줄어든다.

## 곱군 위의 Fourier 변환

[Mellin 변환](mellin-transform.md) $\int_0^\infty f(t)t^s\thinspace dt/t$ 에서 $dt/t$ 는 곱군 $\mathbb R_{\gt 0}$ 의 [Haar 측도](haar-measure.md)이고 $t\mapsto t^s$ 는 그 군의 준지표다. Mellin 변환은 $\mathbb R_{\gt 0}$ 위의 Fourier 변환이다.

Tate 의 zeta 적분은 $\mathbb R_{\gt 0}$ 대신 이델류군 $K^\times\backslash\mathbb A_K^\times$ 를, $t^s$ 대신 Hecke 지표 $\chi\cdot\vert\cdot\vert^s$ 를 놓은 Mellin 변환이다. $K=\mathbb Q$ 이고 $\chi$ 가 자명하면 이델류군은 $\mathbb R_{\gt 0}\times\prod_p\mathbb Z_p^\times$ 이고, 직관 절의 적분은 $\prod_p\mathbb Z_p^\times$ 쪽에서 상수인 함수의 Mellin 변환이다.

## Hecke 지표와 zeta 적분

**Hecke 지표(Hecke character)** 는 이델류군의 연속 준지표 $\chi\colon K^\times\backslash\mathbb A_K^\times\to\mathbb C^\times$ 다. $K^\times$ 에서 자명하다는 조건이 고전적 서술의 "무한 자리에서의 조건 + 법 $\mathfrak m$ 에서의 합동 조건" 을 한꺼번에 담는다.

$f\in\mathcal S(\mathbb A_K)$ 와 Hecke 지표 $\chi$ 에 대해 **대역 zeta 적분(global zeta integral)** 을 정의한다. 측도 $d^\times x$ 는 국소 측도 $dx_v/\vert x_v\vert_v$ 들을 정규화해 곱한 것이다.

$$
Z(f,\chi,s)=\int_{\mathbb A_K^\times}f(x)\thinspace\chi(x)\thinspace\vert x\vert_{\mathbb A}^{s}\thickspace d^\times x
$$

$\chi$ 가 유니터리이면 $\mathrm{Re}(s)\gt 1$ 에서 절대수렴한다. $f=\bigotimes f_v$ 이면 적분이 자리마다 쪼개진다.

$$
\begin{aligned}
Z(f,\chi,s)&=\prod_vZ_v(f_v,\chi_v,s)\cr
Z_v(f_v,\chi_v,s)&=\int_{K_v^\times}f_v(x)\chi_v(x)\vert x\vert_v^{s}\thinspace d^\times x
\end{aligned}
$$

# 성질

## 국소 계산

유한 자리 $v\mid p$ 에서 $\mathrm{vol}(\mathcal O_v^\times)=1$ 로 정규화하고 $f_v=\mathbf 1_{\mathcal O_v}$ 를 넣으면, $\mathcal O_v\setminus\lbrace 0\rbrace$ 이 $\varpi^n\mathcal O_v^\times$ 들로 분할되므로

$$
Z_v(\mathbf 1_{\mathcal O_v},\chi_v,s)=\sum_{n\ge0}\chi_v(\varpi)^nN\mathfrak p^{-ns}=\frac1{1-\chi_v(\varpi)N\mathfrak p^{-s}}
$$

가 된다. $\chi_v$ 가 분기하면($\mathcal O_v^\times$ 에서 자명하지 않으면) $\int_{\mathcal O_v^\times}\chi_v=0$ 이어서 $\mathbf 1_{\mathcal O_v}$ 의 적분은 $0$ 이다. 그래서 $\chi_v$ 가 자명해지는 가장 작은 $1+\mathfrak p^{c}$ 의 정의함수를 쓰고, 그 적분은 $s$ 에 의존하지 않는 상수 $\mathrm{vol}(1+\mathfrak p^{c})$ 다. 분기한 소수의 Euler 인자가 $1$ 인 것이 이 계산에서 나온다.

무한 자리는 [실수](real-numbers.md)와 [복소수](complex-numbers.md)를 나눠 계산한다.

| 자리 | 시험함수 fᵥ | Zᵥ(fᵥ,s) |
|---|---|---|
| $v$ 유한, $\chi_v$ 비분기 | $\mathbf 1_{\mathcal O_v}$ | $(1-\chi_v(\varpi)N\mathfrak p^{-s})^{-1}$ |
| $v$ 유한, $\chi_v$ 분기 | $1+\mathfrak p^{c}$ 의 정의함수 | $\mathrm{vol}(1+\mathfrak p^{c})$ |
| $v$ 실수 | $e^{-\pi x^2}$ | $\pi^{-s/2}\Gamma(s/2)$ |
| $v$ 복소수 | $e^{-2\pi\vert z\vert^2}$ | $2(2\pi)^{-s}\Gamma(s)$ |

복소 자리의 값은 측도를 어떻게 정규화하느냐에 따라 상수배가 달라진다. Tate 의 자기쌍대 측도로 계산하면 $(2\pi)^{1-s}\Gamma(s)$ 이고, 표의 값은 이것을 $\pi$ 로 나눈 관례다.

국소 함수방정식(local functional equation)은 각 자리에서 따로 성립한다. $f_v$ 를 바꿔 가며 두 적분의 비를 보면 $f_v$ 에 의존하지 않는 인자가 남는다.

$$
\frac{Z_v(\hat f_v,\chi_v^{-1},1-s)}{Z_v(f_v,\chi_v,s)}=\gamma_v(\chi_v,s)
$$

$\gamma_v$ 는 국소 $L$ 인자의 비와 근 수(root number) $\varepsilon_v(\chi_v,s)$ 로 쪼개진다. 대역 함수방정식의 $\varepsilon$ 인자는 이 국소 근 수들의 곱이며, 유한 개를 빼면 모두 $1$ 이다.

## Tate 의 정리

> $f\in\mathcal S(\mathbb A_K)$ 와 Hecke 지표 $\chi$ 에 대해 $Z(f,\chi,s)$ 는 $s$ 평면 전체로 유리형 접속되고 다음 함수방정식을 만족한다.
>
> $$
> Z(f,\chi,s)=Z(\hat f,\chi^{-1},1-s)
> $$
>
> $\chi$ 가 자명할 때만 극이 있고, $s=0$ 과 $s=1$ 에서 단순극이며 유수는 각각 $-\kappa f(0)$ 와 $\kappa\hat f(0)$ 다. 여기서 $\kappa=\mathrm{vol}(\mathbb A_K^1/K^\times)$ 다.

증명의 요지는 세 단계다.

1. 이델군을 노름 $\vert x\vert_{\mathbb A}=t$ 의 값으로 층층이 자른다. $\mathbb A_K^\times\cong\mathbb A_K^1\times\mathbb R_{\gt 0}$ 이므로 적분이 노름 1 이델군 $\mathbb A_K^1$ 위의 안쪽 적분과 $t\gt 0$ 위의 바깥 적분으로 나뉜다. 바깥 적분은 안쪽 적분값에 $t^s$ 를 곱해 $dt/t$ 로 적분한다.
2. $t\ge1$ 부분은 $f$ 의 급감으로 모든 $s$ 에서 수렴하는 정함수다.
3. $t\lt 1$ 부분에 Riemann–Roch 항등식(Riemann–Roch identity)을 쓴다. $\mathrm{vol}(\mathbb A_K/K)=1$ 인 Poisson 합공식을 $x$ 배 만큼 늘린 것이고 다음과 같다.

$$
\sum_{\alpha\in K}f(\alpha x)=\frac1{\vert x\vert_{\mathbb A}}\sum_{\alpha\in K}\hat f\negthinspace\left(\frac\alpha x\right)
$$

셋째 단계에서 양변을 $t\lt 1$ 구간에서 적분하면 $x\mapsto x^{-1}$ 치환으로 $t\ge1$ 구간의 $\hat f$ 적분이 나온다. 이 과정에서 $\alpha=0$ 항이 따로 남아 $f(0)/s$ 와 $\hat f(0)/(1-s)$ 꼴의 극 두 개를 만든다.

적분이 이미 자리별 곱으로 쪼개져 있으므로, 하나의 함수방정식에서 모든 $L$ 함수의 함수방정식이 동시에 나온다.

## 측도 정규화와 판별식

$\mathrm{vol}(\mathbb A_K/K)=1$ 이라는 정규화를 국소 측도의 곱으로 풀어 쓰면, 유한 자리에서 $\mathrm{vol}(\mathcal O_v)=1$ 이 아니라 $N\mathfrak d_v^{-1/2}$ 여야 한다. 차분 아이디얼 $\mathfrak d$ 의 노름이 판별식 $\vert d_K\vert$ 이므로 전체에서 $\vert d_K\vert^{-1/2}$ 가 빠져나오고, $\vert x\vert^s$ 를 곱한 뒤에는 $\vert d_K\vert^{s/2}$ 로 나타난다. 완비 zeta 함수는 다음과 같다.

$$
\Lambda_K(s)=\vert d_K\vert^{s/2}\Big(\pi^{-s/2}\Gamma(s/2)\Big)^{r_1}\Big(2(2\pi)^{-s}\Gamma(s)\Big)^{r_2}\zeta_K(s)
$$

이 함수는 $\Lambda_K(s)=\Lambda_K(1-s)$ 를 만족하고, 그 판별식, 감마 인자, $\zeta_K$ 가 모두 국소 적분과 측도 정규화에서 나온다.

## 유수와 유수 공식

$\chi$ 가 자명할 때 $s=1$ 의 유수가 $\kappa=\mathrm{vol}(\mathbb A_K^1/K^\times)$ 라는 것이 위 정리의 내용이다. 아델의 [콤팩트성](compactness.md)을 써서 이 부피를 계산하면 류수(class number) $h$, 조절자(regulator) $R$, 1 의 거듭제곱근의 개수 $w$, 판별식으로 표현된다.

$$
\mathrm{Res_{s=1}}\thinspace\zeta_K(s)=\frac{2^{r_1}(2\pi)^{r_2}hR}{w\sqrt{\vert d_K\vert}}
$$

이것이 Dirichlet 의 류수 공식(class number formula)이다. $h$ 는 노름 1 이델류군을 아이디얼류로 나눈 조각의 개수, $R$ 은 단원 격자의 기본 영역의 부피이고, $w$ 와 $\sqrt{\vert d_K\vert}$ 는 측도 정규화에서 나온다.

# 활용

## 고전적 방법과의 대조

| 항목 | 고전적 방법 | Tate 의 방법 |
|---|---|---|
| 함수방정식의 출처 | theta 변환식(수체마다 격자 계산) | 아델의 자기쌍대성 + Poisson |
| 감마 인자 | 밖에서 맞춰 넣음 | 무한 자리 국소 적분 |
| 판별식 $\vert d_K\vert^{s/2}$ | 격자의 공변량 계산 | 자기쌍대 측도의 부피 |
| $\varepsilon$ 인자 | [Gauss 합](gauss-sums.md)으로 개별 계산 | 국소 근 수의 곱 |
| Hecke 지표 | 법과 무한 성분의 조건 | 이델류군의 지표 하나 |
| 적용 범위 | 수체마다 다시 계산 | 함수체까지 같은 증명 |

$\mathbb F_q(T)$ 같은 함수체에서도 아델과 이델이 그대로 정의되고 Riemann–Roch 항등식이 곡선의 [Riemann–Roch 정리](riemann-roch.md)가 되므로, 한 증명이 수체와 함수체를 함께 다룬다. 이 대응이 항등식 이름의 유래다.

## 이후의 발전

Godement 와 Jacquet 이 이 논문을 $\mathrm{GL_n}$ 으로 올렸다. 시험함수를 [행렬](matrices.md) 공간 $M_n(\mathbb A)$ 위에서 잡고 자기동형 표현 $\pi$ 의 행렬 계수를 곱해 적분하면

$$
Z(f,\pi,s)=\int_{\mathrm{GL_n}(\mathbb A)}f(g)\thinspace\langle\pi(g)v,\tilde v\rangle\thinspace\vert\det g\vert^{s+\frac{n-1}2}\thinspace dg
$$

가 되고, 같은 논법이 $L(s,\pi)$ 의 해석적 접속과 함수방정식을 준다. $n=1$ 이 Tate 의 zeta 적분이다. [Langlands 강령](langlands-program.md)에서 [Rankin–Selberg 적분](rankin-selberg.md)처럼 자기동형 표현의 $L$ 함수를 군 위의 적분으로 다루는 방법이 이 꼴을 따른다.

[^1]: John Tate, *Fourier Analysis in Number Fields and Hecke's Zeta-Functions*, 1950년 Princeton 학위논문. Cassels–Fröhlich, *Algebraic Number Theory* (1967) 15장에 수록. 국소 계산은 2절, Riemann–Roch 항등식과 대역 정리는 4.2절이다.

# 연관 문서

## 선수지식

- [아델](adeles.md)
- [Riemann zeta 함수](riemann-zeta.md)
- [Pontryagin 쌍대성](pontryagin-duality.md)

## 더 알아보기

- [Gauss 합](gauss-sums.md)
- [Godement–Jacquet 적분](godement-jacquet.md)

#number_theory #analysis #paper
