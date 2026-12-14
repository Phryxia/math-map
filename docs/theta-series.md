# theta 급수

# 개요

**theta 급수(theta series)** 는 [격자](lattices.md)의 점을 원점에서의 거리별로 세어 [생성함수](generating-functions.md)로 묶은 것이다. 정사각형 격자 $\mathbb Z^2$ 에서 길이의 제곱이 $0,1,2,4,5$ 인 점은 $1,4,4,4,8$ 개이므로, $x$ 의 지수를 길이의 제곱으로 두면 생성함수는 $1$, $4x$, $4x^2$, $4x^4$, $8x^5$ 을 더하는 것으로 시작한다. 길이의 제곱이 $n$ 인 점의 개수를 모든 $n$ 에 대해 한 번에 아는 방법이 문제다. 이 급수는 [모듈러 형식](modular-forms.md)이 되고 모듈러 형식의 공간은 유한차원이므로, 처음 몇 계수를 맞추어 급수 전체를 알려진 형식으로 적고 모든 개수를 구한다.

# 직관

$\mathbb Z^2$ 에서 길이의 제곱이 $n$ 인 점의 개수 $r_2(n)$ 을 세려고 한다. $n=5$ 이면 $(\pm1,\pm2)$, $(\pm2,\pm1)$ 의 $8$ 개이고, $n$ 이 커지면 하나씩 세는 일은 끝이 없다. 상반평면의 점 $\tau$ 에 대해, 개수를 다음 함수의 계수로 묶는다.

$$
\Theta(\tau)=\sum_{(a,b)\in\mathbb Z^2}e^{\pi i\tau(a^2+b^2)}
$$

Gauss 함수의 [Fourier 변환](fourier-transform.md)이 다시 Gauss 함수라는 사실과 [Poisson 합 공식](poisson-summation.md)에서 다음이 나온다.

$$
\Theta(-1/\tau)=(\tau/i)\thinspace\Theta(\tau)
$$

$\tau$ 와 $-1/\tau$ 에서의 값이 이렇게 묶인다.

$\tau$ 를 $\tau+1$ 로 바꾸면 각 항에 $e^{\pi i(a^2+b^2)}=(-1)^{a^2+b^2}$ 가 곱해지므로 $\Theta$ 는 그대로 있지 않다. 길이의 제곱이 홀수인 점 $(1,0)$ 이 있기 때문이다. 모든 점의 길이의 제곱이 짝수이고 위 변환식처럼 자기 자신과 묶이는 격자라면 $\tau\mapsto\tau+1$ 에서도 그대로다. 두 변환 $\tau\mapsto\tau+1$ 과 $\tau\mapsto -1/\tau$ 가 $\mathrm{SL_2}(\mathbb Z)$ 를 생성하므로, 그런 격자의 생성함수는 [모듈러 형식](modular-forms.md)이 된다.

8 차원에서 이 조건을 만족하는 격자가 [E₈ 격자](e8-lattice.md)이고, 그 생성함수는 무게 $4$ 의 모듈러 형식이다. $m$ 의 약수의 세제곱을 모두 더한 값을 $\sigma_3(m)$ 으로 쓰면, 무게 $4$ 의 모듈러 형식은 [Eisenstein 급수](eisenstein-series.md) $E_4$ 의 상수배뿐이다.

$$
E_4=1+240\sum_{m\ge1}\sigma_3(m)q^m
$$

상수항이 $1$ 이므로 생성함수는 $E_4$ 자신이다. 그래서 $E_8$ 에서 길이의 제곱이 $2m$ 인 점은 $240\sigma_3(m)$ 개이고, $m=1$ 이면 $240$ 개다.

# 정의

## 격자의 theta 급수

$L\subset\mathbb R^n$ 이 완전계수 격자이고 $q=e^{2\pi i\tau}$ 다. 유한집합 $S$ 의 원소 개수를 $\vert S\vert$ 로 쓰고, 길이의 제곱이 $m$ 인 격자점의 개수를 $N_L(m)$ 으로 둔다.

$$
N_L(m)=\bigl\vert\lbrace x\in L:\Vert x\Vert^2=m\rbrace\bigr\vert
$$

**theta 급수** 는 다음과 같다.

$$
\begin{aligned}
\Theta_L(\tau)&=\sum_{x\in L}e^{\pi i\tau\Vert x\Vert^2}\cr
&=\sum_{m\ge0}N_L(m)\thinspace q^{m/2}
\end{aligned}
$$

$q$ 의 지수는 길이의 제곱의 절반이다. 직관 절의 $\mathbb Z^2$ 이면 다음과 같다.

$$
\Theta_{\mathbb Z^2}=1+4q^{1/2}+4q+4q^2+8q^{5/2}+\cdots
$$

$L$ 이 **짝수(even)** 라는 것은 모든 점의 길이의 제곱이 짝수라는 뜻이다. **유니모듈러(unimodular)** 라는 것은 쌍대격자 $L^\ast$ 가 $L$ 과 같다는 뜻이고, 정수 격자에서는 Gram [행렬](matrices.md)의 [행렬식](determinants.md)이 $1$ 인 것과 같다.

$E_8$ 은 좌표가 모두 정수이거나 모두 정수에 $1/2$ 을 더한 수이고 좌표의 합이 짝수인 점들의 격자로, 8 차원 짝수 유니모듈러 격자다.

$$
E_8=\Bigl\lbrace x\in\mathbb Z^8\cup\bigl(\mathbb Z+\tfrac12\bigr)^8:\sum_i x_i\in2\mathbb Z\Bigr\rbrace
$$

## Jacobi theta 와 삼중곱

고전적 theta 함수는 변수 두 개짜리다. $w=e^{2\pi iz}$ 로 둔다.

$$
\vartheta(z,\tau)=\sum_{n\in\mathbb Z}q^{n^2/2}w^n
$$

Jacobi 삼중곱 항등식(Jacobi triple product identity)이 이 합을 곱으로 바꾼다.

$$
\sum_{n\in\mathbb Z}q^{n^2/2}w^n=\prod_{n\ge1}(1-q^n)(1+q^{n-1/2}w)(1+q^{n-1/2}w^{-1})
$$

$\mathbb Z$ 격자의 theta 급수가 $\vartheta(0,\tau)$ 이며, 위 항등식이 합과 곱 두 서술을 잇는다.

## Dedekind eta 와 변환식

[Dedekind eta 함수](dedekind-eta-function.md)는 다음 곱이다.

$$
\eta(\tau)=q^{1/24}\prod_{n\ge1}(1-q^n)
$$

이 함수는 $\eta(-1/\tau)=\sqrt{-i\tau}\thinspace\eta(\tau)$ 를 만족한다. $\eta^{24}$ 이 무게 $12$ 의 첨점형식 $\Delta$ 이고, 무게가 정수가 아닌 $\eta$ 는 변환할 때 24 차 단위근이 곱해지는 무게 $1/2$ 의 형식이다.

# 성질

## 변환식

$\mathbb R^n$ 의 Gauss 함수 $f_t(x)=e^{-\pi t\Vert x\Vert^2}$ 는 Fourier 변환에서 거의 자기 자신이다.

$$
\begin{aligned}
\widehat{f_t}(y)&=t^{-n/2}e^{-\pi\Vert y\Vert^2/t}\cr
&=t^{-n/2}f_{1/t}(y)
\end{aligned}
$$

격자 위의 Poisson 합공식은 격자 위에서 $f$ 를 더한 값을, 쌍대격자 위에서 $\hat f$ 를 더해 격자의 부피로 나눈 값과 같다고 놓는다.

$$
\sum_{x\in L}f(x)=\frac1{\mathrm{vol}(L)}\sum_{y\in L^\ast}\hat f(y)
$$

여기에 Gauss 함수를 넣으면 다음을 얻는다.

$$
\Theta_L(-1/\tau)=\frac{(\tau/i)^{n/2}}{\mathrm{vol}(L)}\thinspace\Theta_{L^\ast}(\tau)
$$

$L^\ast=L$ 이면 오른쪽이 다시 $\Theta_L$ 이라 무게 $n/2$ 의 모듈러 변환이 된다. [Tate 의 zeta 적분](tate-zeta-integral.md)에서 $\zeta$ 의 함수방정식을 준 것도 같은 Poisson 합공식이며, 자기쌍대성이 대칭을 낳는 구조가 격자에서 되풀이된다.

## 짝수 유니모듈러 격자의 분류

> 짝수 유니모듈러 격자는 $n\equiv0\pmod8$ 일 때만 존재한다[^1]. 각 차원에서의 개수는 $n=8$ 에서 $E_8$ 하나, $n=16$ 에서 2 개, $n=24$ 에서 [Niemeier 격자](niemeier-lattices.md) 24 개다.

$8\mid n$ 이라는 조건이 theta 급수에서 나온다. $n$ 이 8 의 배수가 아니면 필요할 때 $L$ 을 두 번 또는 네 번 직합해 $n\equiv4\pmod8$ 로 만들 수 있다. 그러면 $n/2$ 가 $4$ 로 나눈 나머지가 $2$ 이므로 변환식의 인자 $i^{-n/2}$ 가 $-1$ 이 된다.

$$
\Theta_L(-1/\tau)=-\tau^{n/2}\thinspace\Theta_L(\tau)
$$

그래서 $\Theta_L(\tau)\thinspace(d\tau)^{n/4}$ 은 $\tau\mapsto\tau+1$ 에서 그대로이고 $\tau\mapsto-1/\tau$ 에서 부호만 바뀐다. 두 변환을 이어 붙인 $\tau\mapsto-1/(\tau+1)$ 은 세 번 하면 항등변환인데, 부호는 세 번 바뀌어 $-1$ 이 된다. 이 형식이 $0$ 이어야 하므로 상수항이 $1$ 인 $\Theta_L$ 과 모순이다.

차원 $n=24$ 에서 무게 $12$ 의 모듈러 형식 공간 $M_{12}$ 는 $E_4^3$ 와 $\Delta$ 를 기저로 하는 2 차원이라, theta 급수가 상수항 $1$ 과 $\Delta$ 의 계수 하나로 결정된다. 그 자유도가 길이의 제곱이 $2$ 인 벡터(근)의 개수 $N_L(2)$ 이며, $N_L(2)=0$ 인 유일한 격자가 [Leech 격자](leech-lattice.md)다. Leech 격자는 근이 없어 가장 짧은 벡터의 길이의 제곱이 $4$ 이고, 이 큰 최소 거리가 24 차원 [구 채우기](sphere-packing.md)에서 Leech 격자가 최적인 이유의 출발점이다.

## 계수 항등식

$\Theta_{E_8}=E_4$ 에서 $N_{E_8}(2m)=240\sigma_3(m)$ 이 나온다. 같은 논법의 다른 예들이 있다.

| 격자 | 무게 | 공간 | theta 급수 |
|---|---|---|---|
| $E_8$ | 4 | 1 차원의 $M_4$ | $E_4$ |
| $E_8\oplus E_8$ 과 $D_{16}^+$ | 8 | 1 차원의 $M_8$ | $E_4^2$ (두 격자가 같은 급수) |
| Niemeier 격자 | 12 | 2 차원의 $M_{12}$ | $E_4^3+(N_L(2)-720)\Delta$ |
| Leech | 12 | $M_{12}$ | $E_4^3-720\Delta$ |

$E_4^3$ 의 $q$ 계수가 $720$ 이고 $\Delta$ 의 $q$ 계수가 $1$ 이므로, $q$ 계수를 $N_L(2)$ 에 맞추면 셋째 줄이 나온다.

길이 분포는 격자의 완전한 불변량이 아니다. 두 번째 줄의 두 격자는 길이 분포가 같은 서로 다른 격자이고, Milnor 는 이 두 격자로 라플라시안의 [고윳값](eigenvalues.md)이 모두 같지만 등거리가 아닌 16 차원 평평한 [원환면](torus.md) 두 개를 만들었다.

## eta 곱과 첨점형식

$\eta(a\tau)$ 꼴을 여러 개 곱해 만든 형식을 eta 곱(eta quotient)이라 한다. 무게와 레벨이 지수로 계산되며, 낮은 레벨의 첨점형식이 종종 이 꼴로 명시된다. $\Delta(\tau)=\eta(\tau)^{24}$ 외에 다음 두 예가 있다.

$$
\eta(\tau)^2\eta(11\tau)^2\in S_2(\Gamma_0(11))
$$

$$
\eta(\tau)\eta(23\tau)\in S_1(\Gamma_0(23),\chi)
$$

$\chi$ 는 법 $23$ 의 이차 지표다. 첫째가 [Hecke 작용소](hecke-operators.md)에 나오는 레벨 11 새형식이고 $X_0(11)$ 의 정칙 [미분형식](differential-forms.md)이다. $11$ 이 아닌 소수 $p$ 에서 그 $q^p$ 계수를 $a_p$ 라 하면, [타원곡선](elliptic-curves.md) $X_0(11)$ 의 $\mathbb F_p$ 점 개수가 $p+1-a_p$ 다.

## 분할수와 오각수

$\eta$ 의 역수가 [분할수](partitions.md)의 생성함수다.

$$
\prod_{n\ge1}\frac1{1-q^n}=\sum_{n\ge0}p(n)q^n
$$

반대로 곱 자체는 Jacobi 삼중곱의 특수한 경우로 아주 성긴 급수가 된다. Euler 의 오각수 정리(pentagonal number theorem)다.

$$
\begin{aligned}
\prod_{n\ge1}(1-q^n)&=\sum_{k\in\mathbb Z}(-1)^kq^{k(3k-1)/2}\cr
&=1-q-q^2+q^5+q^7-q^{12}-q^{15}+\cdots
\end{aligned}
$$

계수는 $0,\pm1$ 뿐이고, 양변에 분할수의 생성함수를 곱하면 다음 점화식이 나온다.

$$
p(n)=p(n-1)+p(n-2)-p(n-5)-p(n-7)+\cdots
$$

# 활용

- 구 채우기. $E_8$ 과 Leech 격자의 최적성 증명에 theta 급수를 쓴다. Viazovska 의 magic function 구성이 준모듈러 형식으로 이루어진다.
- 부호 이론. 이진 부호의 무게 열거다항식과 격자의 theta 급수가 Construction A 로 대응하고, [MacWilliams 항등식](macwilliams-identity.md)이 theta 변환식에 대응한다.
- 끈 이론과 등각장론. 분배함수가 $\eta$ 와 theta 의 비로 쓰이며, 모듈러 불변성이 물리적 무모순성 조건이 된다.
- 표현론. Leech 격자에서 만든 [정점작용소대수](vertex-operator-algebras.md)의 자기동형군이 Monster 군이고, 그 차수별 차원의 생성함수가 $j-744$ 다. 이것이 [괴물 달빛 추측](monstrous-moonshine.md)의 내용이다.

[^1]: 짝수 유니모듈러 격자의 분류, Niemeier 목록, 각 격자의 theta 급수는 J. Conway, N. Sloane, *Sphere Packings, Lattices and Groups* (3판, 1999) 의 4장, 7장, 16장. 8 의 배수 조건의 증명은 J.-P. Serre, *A Course in Arithmetic* (1973) 7장. Jacobi 삼중곱과 오각수 정리는 G. Andrews, *The Theory of Partitions* (1976) 2장. η 의 변환식은 T. Apostol, *Modular Functions and Dirichlet Series in Number Theory* (2판, 1990) 3장.

# 연관 문서

## 선수지식

- [모듈러 형식](modular-forms.md)
- [격자](lattices.md)
- [Poisson 합 공식](poisson-summation.md)

## 더 알아보기

- [괴물 달빛 추측](monstrous-moonshine.md)
- [Mock 모듈러 형식](mock-modular-forms.md)
- [Jacobi 형식](jacobi-forms.md)
- [Weil 표현](weil-representation.md)
- [Niemeier 격자](niemeier-lattices.md)

#number_theory #combinatorics #complex_analysis
