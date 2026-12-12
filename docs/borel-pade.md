# Borel–Padé 재합산

# 개요

**Borel–Padé 재합산(Borel–Padé resummation)** 은 발산하는 [멱급수](power-series.md)에 값을 주는 Borel 합을, 계수 몇 개만 아는 급수에서 수치로 계산하는 절차다. 예로 $\sum_n (-1)^n n!\thinspace x^n$ 은 $x\ne 0$ 인 어느 점에서도 수렴하지 않고, 이 급수에 Borel 합으로 값을 주려면 계수에서 만든 새 급수를 그 수렴 원 밖까지 이어야 한다. 이 절차는 끊긴 급수와 계수가 같은 유리함수를 만들어 수렴 원 밖의 값을 그 유리함수의 값으로 대신한다.

# 직관

큰 $x$ 에서 Euler 급수 $\tilde f(x)=\sum_{n\ge 0}(-1)^nn!\thinspace x^{-n-1}$ 에 값을 주려 한다. 이웃한 항의 비의 절댓값이 $(n+1)/x$ 이므로, $n$ 이 $x$ 를 넘으면 항이 커져 어느 $x$ 에서도 급수는 발산한다. 계수를 $n!$ 로 나누면 $\hat f(\zeta)=\sum_{n\ge 0}(-1)^n\zeta^n$ 이 나오고, 이것을 Borel 변환(Borel transform)이라 한다. [Stokes 현상](stokes-phenomenon.md)에서 쓰는 Borel 합(Borel sum)은 다음 적분이다.

$$
\mathcal S_\theta \tilde f(x) = \int_0^{e^{i\theta}\infty} e^{-x\zeta}\thinspace\hat f(\zeta)\thinspace d\zeta
$$

$\hat f$ 의 급수는 $\vert\zeta\vert\lt 1$ 에서만 수렴하는데 적분은 $\zeta=\infty$ 까지 간다. 이 예에서는 급수가 등비급수라서 $\hat f(\zeta)=1/(1+\zeta)$ 로 이어 쓸 수 있다. 실제 문제에서는 계수 몇십 개만 알고 닫힌 꼴을 모른다.

계수 $1,-1,1,-1$ 만으로 분자와 분모가 다항식인 함수를 맞춘다. 분모를 $1+q\zeta$ 로 두고 $(1+q\zeta)(1-\zeta+\zeta^2-\cdots)$ 의 $\zeta$ 계수가 $0$ 이 되게 하면 $q=1$ 이고, 곱은 $1$ 이 된다. 그래서 $1/(1+\zeta)$ 가 나오고, 이 함수는 수렴 원 밖에서도 값을 주며 분모의 영점 $\zeta=-1$ 이 $\hat f$ 의 특이점이다. 계수로 유리함수를 맞추는 이 방법이 [Padé 근사](pade-approximants.md)이고, Borel 합의 연장을 Padé 근사로 대신하는 절차가 Borel–Padé 재합산이다.

# 정의

## Padé 근사

급수 $c(\zeta) = \sum_{n\ge0}c_n\zeta^n$ 에 대해 $\lbrack L/M\rbrack$ **Padé 근사(Padé approximant)** 는

$$
\lbrack L/M\rbrack(\zeta) = \frac{P_L(\zeta)}{Q_M(\zeta)}, \qquad \deg P_L \le L,\ \deg Q_M \le M,\ Q_M(0)=1
$$

이면서 $c(\zeta) - P_L/Q_M = O(\zeta^{L+M+1})$ 인 것이다. 조건을 $Q_M c - P_L = O(\zeta^{L+M+1})$ 로 바꿔 쓰면 계수 비교가 선형이 된다. $Q_Mc$ 의 $\zeta^m$ 계수는 $\sum_jq_jc_{m-j}$ 이고, $P_L$ 은 차수가 $L$ 이하라서 $m=L+1,\dots,L+M$ 에서는 이 계수 자체가 $0$ 이어야 한다. 그래서 분모 계수 $q_1,\dots,q_M$ 은

$$
\sum_{j=0}^{M} q_j\thinspace c_{L+k-j} = 0, \qquad k = 1,\dots,M \quad (q_0 = 1)
$$

이라는 [Toeplitz](toeplitz-matrices.md) 선형계로 결정되고, 분자는 $p_k = \sum_{j\le\min(k,M)}q_j c_{k-j}$ 다. 선형계의 [행렬](matrices.md)이 특이하면 그 자리의 Padé 표(Padé table)가 **비정규(non-normal)** 다. 낮은 차수의 근사가 이미 정확한 경우에 일어난다.

직관 절의 $\hat f$ 에서 $\lbrack 1/1\rbrack$ 은 $k=1$ 의 식 $c_2+q_1c_1=0$ 에서 $q_1=1$, 분자 $p_0=1$, $p_1=c_1+q_1c_0=0$ 이므로 $1/(1+\zeta)$ 다. $e^\zeta$ 는 $c_0=c_1=1$, $c_2=1/2$ 이므로 $c_2+q_1c_1=0$ 에서 $q_1=-1/2$ 이고, $p_0=1$, $p_1=c_1+q_1c_0=1/2$ 이다. 그래서 $\lbrack 1/1\rbrack$ 은 $(1+\zeta/2)/(1-\zeta/2)$ 이다. 이것을 전개하면 $\zeta^2$ 항까지는 $e^\zeta$ 와 같고 $\zeta^3$ 의 계수가 $1/4$ 이다. $e^\zeta$ 의 $\zeta^3$ 계수는 $1/6$ 이므로 차가 $\zeta^3$ 항에서 처음 생겨 $O(\zeta^3)$ 이다.

## Borel–Padé 절차

1. 발산급수 $\tilde f(x) = \sum a_n x^{-n-1}$ 의 계수를 $N$ 개까지 구한다.
2. $c_n = a_n/n!$ 로 Borel 변환하고 이 계수로 $\lbrack L/M\rbrack$ Padé 근사를 만든다. $L + M + 1 \le N$ 이고 보통 대각 $L=M$ 을 쓴다.
3. 분모의 영점을 구해 특이점 배치를 읽는다. 가장 가까운 영점이 $\zeta = A$ 면 지수적으로 작은 항의 크기가 $e^{-Ax}$ 다. 그 극을 도는 적분에서 $e^{-x\zeta}$ 가 $\zeta=A$ 의 값 $e^{-Ax}$ 로 나오기 때문이다.
4. 유리함수를 특이 방향을 피해 무한대까지 적분해 $\mathcal S_\theta\tilde f(x)$ 를 얻는다. 특이 방향의 좌우로 각각 적분하면 두 측면 합이 나오고 차이가 Stokes 상수를 준다.

3 번과 4 번은 따로 쓸 수 있다. Euler 급수에서는 $\lbrack 1/1\rbrack$ 의 영점이 $\zeta=-1$ 이어서 특이 방향이 음의 실축이고, 양의 실축을 따라 적분하면 $\int_0^\infty e^{-x\zeta}/(1+\zeta)\thinspace d\zeta$ 가 나온다.

# 성질

## 절단선과 극점열

Padé 근사의 분모의 영점은 원래 함수의 특이점을 가리킨다. 절단선처럼 극점이 아닌 특이성은 극점을 줄지어 세워 근사한다. $\sqrt{1+\zeta}$ 는 $\zeta = -1$ 에서 시작하는 절단선을 가지고, 유리함수에는 절단선이 없다.

극점을 절단선 위에 촘촘히 늘어놓고 각 유수를 작게 잡으면 멀리서 볼 때 그 열은 절단선과 구별되지 않는다. 차수를 올릴수록 Padé 근사의 극점이 촘촘해지고, 가장 가까운 극점이 분지점 위치를, 극점열이 뻗는 방향이 절단선의 방향을 정한다.

## 특이점의 방향

Taylor 계수의 성장률은 수렴 반경, 곧 가장 가까운 특이점까지의 거리를 담고 있으나 방향은 담지 않는다. Padé 는 계수들의 비 대신 계수들 사이의 선형관계(Hankel [행렬식](determinants.md))를 쓰므로 복소평면에서의 위치를 복원하고, 특이점이 여럿이면 차례로 드러난다.

## 수렴이 보장되는 경우

$$
f(z) = \int_0^{\infty}\frac{d\mu(t)}{1 + zt}
$$

꼴로 쓰이는 **Stieltjes 급수(Stieltjes series)** 에서는 모멘트가 Carleman 조건(Carleman condition)을 만족할 때 대각 Padé 수열 $\lbrack M/M\rbrack$ 이 절단면 밖에서 수렴한다. 극점이 모두 음의 실축 위에 놓이고 유수가 모두 양수이며, $\lbrack M/M\rbrack$ 과 $\lbrack M+1/M\rbrack$ 이 참값을 위아래에서 조이므로 오차 한계가 나온다. Euler 급수와 무조화 진동자(anharmonic oscillator)의 바닥 준위가 이 부류다.

일반적인 경우에는 보장이 없다. Padé 수열은 대개 수렴하지만 [측도](measure.md) 0 의 예외 집합에서 어긋날 수 있고(Baker–Gammel–Wills 반례), 실무에서는 차수를 바꿔 가며 결과의 안정성을 본다.

## 가짜 극점

극점 하나가 영점 하나와 거의 겹쳐 서로 상쇄하는 쌍을 **Froissart 쌍(Froissart doublet)** 이라 한다. 계수의 반올림 오차나 수치 잡음에서 생기고, 원래 함수의 특이점이 아니다.

구별법은 세 가지다. 차수를 바꾸면 위치가 크게 흔들리고, 분자의 영점 하나가 옆에 붙어 있으며, 계수를 더 높은 정밀도로 다시 계산하면 사라진다.

## 등각사상 재합산

절단선의 위치를 이미 안다면 극점열로 흉내내는 대신 미리 제거하는 편이 낫다. Borel 평면에서 절단선을 뺀 영역을 단위원판으로 보내는 [등각사상](conformal-mapping.md) $\zeta \mapsto u$ 를 잡고 급수를 $u$ 로 다시 전개하면 새 급수가 원판 전체에서 수렴하고 필요한 계수 수가 줄어든다. 특이점이 반직선 하나에 몰려 있으면 $\zeta = 4u/(1-u)^2$ 류의 사상이 표준이며, Padé 를 뒤에 이어 붙일 수 있다.

# 활용

## 세 급수의 예

세 급수에 같은 절차를 적용한다. 첫째는 Borel 변환이 유리함수인 경우, 둘째는 분지점인 경우, 셋째는 [Airy 함수](airy-functions.md)의 점근급수다.

Euler 급수는 $\lbrack 1/1\rbrack$ 이 이미 정확하다. 극점이 $-1.0000$ 이고, 차수를 올리면 선형계가 특이해져 풀리지 않는다.

분지점 예는 극점이 $-1.0035, -1.032, -1.094, -1.196$ 처럼 줄지어 선다. 차수를 $5 \to 14$ 로 올리면 첫 극점이 $-1.021$ 에서 $-1.0035$ 로 참값에 다가간다. 극점 네 개는 물리적 특이점이 아니라 한 개의 분지점이다.

Airy 함수의 [점근급수](asymptotic-series.md)에서는 음의 실축에서 가장 가까운 극점이 $\lbrack 6/6\rbrack$ 에서 $-2.068$ , $\lbrack 14/14\rbrack$ 에서 $-2.014$ 다. 급수 계수 서른 개만으로 두 안장점의 작용 차이 $A = 2$ 를 세 자리까지 복원했고, $\mathrm{Ai}$ 의 점근에 숨은 항의 크기가 $e^{-2\zeta}$ 임을 알아낸 것이다. $\lbrack 14/14\rbrack$ 목록 맨 앞의 $+1.269$ 는 가짜다. 분자의 영점이 같은 자리에 $1.26921$ 로 소수점 다섯 자리까지 겹치고 낮은 차수에는 없던 것이다.

## 쓰임과 한계

섭동급수의 계수를 수십 개 계산할 수 있으면 이 절차가 비섭동 정보를 준다. 임계지수 계산에서 $\epsilon$ 전개나 고온 전개의 Padé–Borel 합이 표준 도구이고, 양자역학의 무조화 진동자 준위는 Stieltjes 성질 덕분에 오차 한계가 붙는다. 격자 통계모형의 급수 해석에서도 임계점의 위치와 지수를 극점과 유수에서 읽는다.

계수의 정밀도가 결과의 정밀도이고, 가짜 극점이 진짜 구조를 가릴 수 있으며, 특이점이 여러 방향에 흩어져 있으면 대각 Padé 하나로 부족하다. 실무에서는 등각사상으로 아는 구조를 먼저 덜어 내고 남은 것을 Padé 에 맡긴다.[^1]

[^1]: George A. Baker Jr., Peter Graves-Morris, *Padé Approximants*, 2nd ed., Cambridge (1996), 제1부 §1–2 및 제2부 §14 (Stieltjes 급수와 수렴 정리), §17 (수치적 실행과 가짜 극점).

# 연관 문서

## 선수지식

- [Stokes 현상](stokes-phenomenon.md)
- [Padé 근사](pade-approximants.md)

## 더 알아보기

- [정확한 WKB](exact-wkb.md)

#analysis #complex_analysis #computation
