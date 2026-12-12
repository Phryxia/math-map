# Martingale

# 개요

**Martingale** 은 "공정한 게임"의 수학적 모형이다. 공정한 동전을 던져 매 판 $1$ 원을 따거나 잃는 사람이 돈이 바닥나기 전에 목표액에 닿을 확률을 묻는 문제가 이 모형의 첫 예다. Martingale 이론은 지금까지 본 것을 다 알아도 다음 값의 기댓값이 지금 값과 같다는 조건 하나로, 게임을 멈추는 시각까지 기댓값이 변하지 않는다는 등식을 세워 이런 확률을 계산한다.

# 직관

공정한 동전을 던져 매 판 $1$ 원을 따거나 잃는 게임을 한다. $k$ 원으로 시작해 재산이 $0$ 원이 되거나 $N$ 원이 되면 그만둔다. $N$ 원에 먼저 닿을 확률을 구한다. $n$ 판 뒤의 재산을 $S_n$ 이라 하면 매 판의 기대 이득이 $0$ 이므로 모든 $n$ 에서 $E[S_n]=k$ 다.

그만두는 시각 $T$ 는 경로마다 다르다. 고정된 $n$ 이 아니라 $T$ 에서도 $E[S_T]=k$ 가 성립한다면, 그만둘 때 재산이 $0$ 이나 $N$ 이므로 $k=N\cdot P(S_T=N)$ 이고 구하는 확률은 $k/N$ 이다. 이 교체가 언제나 되지는 않는다.

이길 때까지 판돈을 두 배로 올리는 전략에서는 그만두는 순간의 재산이 언제나 $1$ 원이어서 $E[S_T]=1$ 이고 $E[S_0]=0$ 이다. 기댓값을 어떤 $T$ 까지 옮길 수 있는지 정하는 것이 선택적 정지 정리다.

# 정의

## Filtration 과 adapted 과정

확률공간 $(\Omega, \mathcal F, P)$ 위의 증가하는 부분 $\sigma$ -대수 열 $\mathcal F_0 \subseteq \mathcal F_1 \subseteq \dots \subseteq \mathcal F$ 를 **여과(filtration)** 라 한다. $\mathcal F_n$ 은 "시각 $n$ 까지 관측 가능한 정보"다. 확률과정 $(X_n)$ 이 모든 $n$ 에 대해 $X_n$ 이 $\mathcal F_n$ 가측이면 $(X_n)$ 이 여과에 **적합(adapted)** 하다고 한다. 특별한 언급이 없으면 자연 여과(natural filtration) $\mathcal F_n = \sigma(X_0, \dots, X_n)$ 을 쓴다.

## Martingale, submartingale, supermartingale

adapted 이고 모든 $n$ 에 대해 $E\lvert X_n \rvert \lt\infty$ 인 과정 $(X_n)$ 이 다음을 만족하면 각각 **martingale**, **submartingale**, **supermartingale** 이라 한다. 조건부 기댓값은 [조건부 기댓값](conditional-expectation.md)의 정의를 따른다.

$$
E[X_{n+1} \mid \mathcal{F}\_n] = X_n, \qquad
E[X_{n+1} \mid \mathcal{F}\_n] \ge X_n, \qquad
E[X_{n+1} \mid \mathcal{F}\_n] \le X_n .
$$

유리한 게임이면 예측값이 현재보다 크고(submartingale), 불리하면 작다(supermartingale). supermartingale 은 기댓값이 줄어드는데도 이름에 super 가 붙는다. 이 이름은 [조화함수](harmonic-functions.md)의 용어에서 왔다. 우조화함수(superharmonic function)는 값이 주변 평균 이상인 함수이고, 우조화함수에 Markov 연쇄를 넣은 과정이 supermartingale 이 된다.

직관 절의 게임에서 $\xi_k$ 를 $k$ 번째 판의 득실 $\pm 1$ 이라 하면 재산 $S_n=k+\xi_1+\dots+\xi_n$ 은 다음이 성립하므로 martingale 이다.

$$
E\lbrack S_{n+1}\mid\mathcal F_n\rbrack=S_n+E\lbrack\xi_{n+1}\rbrack=S_n
$$

이기는 확률이 $0.6$ 인 동전이면 $E\lbrack\xi_{n+1}\rbrack=0.2$ 여서 submartingale 이다.

## 무작위 걷기, 곱 martingale, Doob martingale

- 무작위 걷기. $\xi_1, \xi_2, \dots$ 가 독립이고 $E[\xi_k] = 0$ 이면 $S_n = \sum_{k \le n} \xi_k$ 는 martingale 이다. $E[\xi_k] \ge 0$ 이면 submartingale 이다. [무작위 걷기](random-walks.md)에서 다루는 단순 대칭 무작위 걷기가 여기 속한다.
- 분산 보정. 위의 상황에서 $\mathrm{Var}(\xi_k) = \sigma^2$ 이면 $S_n^2 - n\sigma^2$ 이 martingale 이다. 전개하면 교차항이 조건부로 사라진다.
- 곱 martingale. $\xi_k \gt 0$ 이 독립이고 $E[\xi_k] = 1$ 이면 $M_n = \prod_{k \le n} \xi_k$ 는 martingale 이다. 우도비(likelihood ratio)가 이 꼴이며, [측도 변환](change-of-measure.md)의 밀도과정이 바로 곱 martingale 이다.
- Doob martingale. 적분 가능한 $Z$ 와 임의의 filtration 에 대해 $X_n = E[Z \mid \mathcal F_n]$ 은 martingale 이다(탑 성질). 정보가 점점 드러나면서 예측이 갱신되는 과정이다. [Azuma–Hoeffding 부등식](azuma-hoeffding-inequality.md)으로 함수가 기댓값 근처에 있을 확률을 누를 때 이 martingale 을 쓴다.
- 조화함수. [Markov 연쇄](markov-chains.md)의 전이행렬 $P$ 와 $Ph = h$ 를 만족하는 조화함수 $h$ 에 대해 $h(X_n)$ 은 martingale 이다. 우조화함수면 supermartingale 이다.

## Martingale 변환

매 시각의 판돈을 과거 정보만으로 정하는 과정 $(H_n)$ 이 모든 $n$ 에서 $\mathcal F_{n-1}$ 가측이면 **예측 가능(predictable)** 하다고 한다. 예측 가능한 $(H_n)$ 과 martingale $(X_n)$ 에 대해 다음 과정을 **martingale 변환(martingale transform)** 이라 한다.

$$
(H \cdot X)\_n \thickspace=\thickspace \sum_{k=1}^{n} H_k (X_k - X_{k-1})
$$

직관 절의 두 배 전략에서 $H_k$ 는 $k-1$ 판까지 진 횟수가 $m$ 이면 $2^m$ 이고, 한 번 이긴 뒤에는 $0$ 이다. $H_k$ 가 $k-1$ 판까지의 결과로 정해지므로 예측 가능하다.

## 정지시간

[확률변수](random-variables.md) $T : \Omega \to \lbrace 0, 1, \dots, \infty\rbrace$ 가 모든 $n$ 에 대해 $\lbrace T \le n\rbrace \in \mathcal F_n$ 이면 **정지시간(stopping time)** 이라 한다. "지금 멈출지를 지금까지의 정보만으로 결정한다"는 뜻이고, 미래를 내다보는 규칙(예: 최고점에서 팔기)은 정지시간이 아니다. 정지된 과정은

$$
X_n^T \thickspace=\thickspace X_{T \wedge n}
$$

로 정의한다. 직관 절의 게임에서 재산이 처음으로 $0$ 이나 $N$ 이 되는 시각은 정지시간이다.

# 성질

## 기댓값의 보존과 볼록함수

탑 성질로 $m \le n$ 이면 $E[X_n \mid \mathcal F_m] = X_m$ 이 따라 나오고(부등식 버전도 동일), 특히 martingale 의 기댓값은 상수다.

$$
E[X_n] = E[X_0] \quad \text{for all } n.
$$

$(X_n)$ 이 martingale 이고 $\varphi$ 가 [볼록](convexity.md)함수이며 $E\lvert \varphi(X_n) \rvert \lt\infty$ 이면 조건부 [Jensen 부등식](jensen-inequality.md)으로 $(\varphi(X_n))$ 은 submartingale 이다. $\varphi(x) = \lvert x \rvert$ 나 $\varphi(x) = x^2$ 가 대표적이다.

## Martingale 변환과 정지된 과정

예측 가능하고 유계인 $(H_n)$ 과 martingale $(X_n)$ 에 대해 $(H\cdot X)$ 는 다시 martingale 이다. 조건부 기댓값에서 $\mathcal F_{k-1}$ 가측인 $H_k$ 를 밖으로 꺼내면 $H_k\thinspace E\lbrack X_k - X_{k-1} \mid \mathcal F_{k-1}\rbrack = 0$ 이다. $(X_n)$ 이 supermartingale 이고 $H_k \ge 0$ 이면 변환도 supermartingale 이다.

$(X_n)$ 이 martingale 이면 정지된 과정 $(X_{T \wedge n})$ 도 martingale 이다. $X_{T\wedge n}=X_0+(H\cdot X)\_n$ 이고 $H_k = \mathbf 1\lbrace T \ge k\rbrace$ 가 예측 가능하므로 앞 문단에서 따라 나온다.

## 선택적 정지 정리

**정리 (Doob).** $(X_n)$ 이 martingale 이고 $T$ 가 정지시간일 때, 다음 중 하나가 성립하면 $E[X_T] = E[X_0]$ 이다.

1. $T$ 가 유계다. 즉 어떤 $N$ 에 대해 $T \le N$ 이 거의 확실하게 성립한다.
2. $T \lt\infty$ 가 거의 확실하고 $(X_{T \wedge n})$ 이 유계다.
3. $E[T] \lt\infty$ 이고 증분이 $\lvert X_{n+1} - X_n \rvert \le c$ 로 유계다.

*증명의 요지.* 정지된 과정이 martingale 이므로 $E[X_{T \wedge n}] = E[X_0]$ 는 모든 $n$ 에서 성립한다. 남은 일은 $n \to \infty$ 에서 극한과 기댓값을 교환하는 것뿐이고, 세 조건은 각각 즉시 성립·[지배 수렴 정리](dominated-convergence.md)·증분 합의 지배를 제공한다.

조건이 없으면 정리는 거짓이다. 대칭 무작위 걷기에서 $T = \inf\lbrace n : S_n = 1\rbrace$ 은 거의 확실하게 유한하지만 $E[S_T] = 1 \neq 0 = E[S_0]$ 이다.

직관 절의 두 배 전략도 같은 꼴이다. $T$ 는 평균 $2$ 판으로 끝나지만, 지는 동안 잃은 돈이 $2^n-1$ 원까지 한없이 커져 $(X_{T\wedge n})$ 도 증분도 유계가 아니다. 그래서 세 조건이 모두 깨지고, 실제로 이 전략을 쓰려면 무한한 자금이 필요하다.

## 도박꾼 파산

$S_n$ 을 대칭 단순 무작위 걷기라 하고 $S_0 = k$ 와 $T = \inf\lbrace n : S_n \in \lbrace 0, N\rbrace\rbrace$ 로 둔다. $T$ 는 거의 확실하게 유한하고 $(S_{T \wedge n})$ 은 $[0, N]$ 에 유계이므로 선택적 정지 정리를 쓸 수 있다.

$$
k \thickspace=\thickspace E[S_T] \thickspace=\thickspace N \cdot P(S_T = N) \thickspace\Rightarrow\thickspace P(S_T = N) = \frac{k}{N}.
$$

두 번째 martingale $S_n^2 - n$ 에 같은 정리를 적용하면 기대 도달 시간이 나온다.

$$
k^2 \thickspace=\thickspace E[S_T^2] - E[T] \thickspace=\thickspace N^2 \cdot \frac{k}{N} - E[T] \thickspace\Rightarrow\thickspace E[T] = k(N - k).
$$

성공확률이 $p \neq 1/2$ 인 비대칭 경우에는 $(q/p)^{S_n}$ 이 martingale 이고, 같은 계산이 고전적인 파산 확률 공식을 준다.

## Doob 최대부등식

**정리.** $(X_n)$ 이 비음 submartingale 이면 임의의 $\lambda \gt 0$ 에 대해

$$
P\Big(\max_{0 \le k \le n} X_k \ge \lambda\Big) \thickspace\le\thickspace \frac{E[X_n]}{\lambda}.
$$

*증명의 요지.* $T = \inf\lbrace k : X_k \ge \lambda\rbrace$ 로 두고 사건 $A = \lbrace\max_{k \le n} X_k \ge \lambda\rbrace$ 를 $\lbrace T \le n\rbrace$ 과 동일시한다. $A$ 위에서 $X_T \ge \lambda$ 이고, submartingale 성질로 $E[X_n \mathbf 1_A] \ge E[X_T \mathbf 1_A] \ge \lambda P(A)$ 이다. 우변은 [Markov 부등식](markov-inequality.md)의 것과 같고 좌변만 최댓값으로 바뀐다.

$p \gt 1$ 에 대한 $L^p$ 최대부등식

$$
E\Big[\max_{k \le n} |X_k|^p\Big] \thickspace\le\thickspace \Big(\frac{p}{p-1}\Big)^p E\big[|X_n|^p\big]
$$

은 위 부등식과 층 공식(layer cake), [Hölder 부등식](holder-inequality.md)으로 얻는다. $p = 2$ 인 경우가 가장 많이 쓰이며, 무작위 걷기의 최대 편차를 추정하는 데 쓰이고, 연속시간 판은 Brown 운동과 확률적분의 최댓값을 누르는 데 쓰인다.

## Upcrossing 부등식과 수렴 정리

구간 $[a, b]$ 에 대한 upcrossing 횟수 $U_n[a, b]$ 를 시각 $n$ 까지 경로가 $a$ 아래에서 $b$ 위로 완전히 올라간 횟수로 정의한다.

**Upcrossing 부등식.** $(X_n)$ 이 supermartingale 이면

$$
(b - a)\thinspace E\big[U_n[a,b]\big] \thickspace\le\thickspace E\big[(X_n - a)^-\big].
$$

*증명의 요지.* $a$ 아래로 내려가면 1 단위를 사고 $b$ 위로 올라가면 파는 예측 가능 전략 $H$ 를 만든다. 완성된 upcrossing 하나마다 최소 $b - a$ 의 이익이 나므로 $(H \cdot X)\_n \ge (b-a) U_n[a,b] - (X_n - a)^-$ 이고, supermartingale 의 비음 전략 변환은 다시 supermartingale 이므로 $E[(H \cdot X)\_n] \le 0$ 이다.

**Martingale 수렴 정리.** $(X_n)$ 이 submartingale 이고 $\sup_n E[X_n^+] \lt\infty$ 이면 $X_n \to X_\infty$ 가 거의 확실하게 성립하고 $E\lvert X_\infty \rvert \lt\infty$ 이다.

*증명의 요지.* 수렴하지 않는 경로는 어떤 유리수 쌍 $a \lt b$ 에 대해 $U_\infty[a,b] = \infty$ 를 만족한다. upcrossing 부등식과 단조수렴으로 $E[U_\infty[a,b]] \lt\infty$ 이므로 각 쌍마다 그 사건은 영집합이고, 유리수 쌍이 가산이므로 합집합도 영집합이다. [Fatou 보조정리](fatou-lemma.md)로 극한의 적분가능성이 나온다.

거의 확실한 수렴이 $L^1$ 수렴을 함의하지는 않는다. 반례로 $P(\xi_k = 2) = P(\xi_k = 0) = 1/2$ 인 곱 martingale $X_n = \prod \xi_k$ 는 $X_n \to 0$ 이지만 $E[X_n] = 1$ 이다. $L^1$ 수렴과 $X_n = E[X_\infty \mid \mathcal F_n]$ 형태의 표현(닫힌 martingale)을 얻으려면 [균등적분성](uniform-integrability.md)이 필요하며, 이는 Doob martingale 이 언제나 균등적분 가능하다는 사실과 짝을 이룬다. $p \gt 1$ 에서는 $L^p$ 유계성만으로 $L^p$ 수렴이 따르는데, 최대부등식이 지배함수를 제공하기 때문이다.

# 활용

## Azuma–Hoeffding 과 집중

증분이 $\lvert X_k - X_{k-1} \rvert \le c_k$ 로 유계인 martingale 에 대해

$$
P\big(X_n - X_0 \ge t\big) \thickspace\le\thickspace \exp\negthinspace\left(-\frac{t^2}{2 \sum_{k=1}^n c_k^2}\right)
$$

가 성립한다(Azuma–Hoeffding 부등식). 증명은 조건부 Hoeffding 보조정리를 지수 모멘트에 반복 적용하는 것으로, 독립 합에 대한 Hoeffding 부등식의 논증을 조건부 기댓값으로 바꿔 쓴 것이다. 이 부등식은 독립성을 요구하지 않는다. 함수 $f(Z_1, \dots, Z_n)$ 에 대해 Doob martingale $X_k = E[f \mid Z_1, \dots, Z_k]$ 를 만들고 각 좌표를 바꿀 때 $f$ 의 변화가 제한된다는 조건(bounded differences)을 쓰면 McDiarmid 부등식이 나온다. 자세한 독립 경우는 [집중부등식](concentration-inequalities.md)에서 다룬다.

## 확률과정과 다른 분야

- 조화함수와 도달 확률. Markov 연쇄에서 경계값 문제의 해는 $h(X_n)$ 이 martingale 이라는 사실과 선택적 정지 정리로 표현된다. 무작위 걷기의 전압-도달확률 대응이 이 원리의 물리적 표현이다.
- 강한 수렴 결과. 독립 합의 [큰 수의 법칙](law-of-large-numbers.md)은 $\sum \xi_k / k$ 형태의 martingale 수렴과 [Kronecker 보조정리](kronecker-lemma.md)로 증명할 수 있다. Lévy 의 0-1 법칙, [Kolmogorov 0-1 법칙](kolmogorov-zero-one-law.md)도 Doob martingale 의 수렴으로 나온다.
- 통계. 순차적 검정(sequential probability ratio test, SPRT)의 우도비는 곱 martingale 이고, 정지 규칙의 오류 확률 경계는 선택적 정지 정리와 최대부등식에서 직접 나온다. 측도 변환의 Radon–Nikodym 밀도과정도 같은 구조다.
- 연속시간. [Brown 운동](brownian-motion.md)에서 $B_t$ 와 $B_t^2 - t$ 그리고 $\exp(\theta B_t - \theta^2 t / 2)$ 는 모두 martingale 이며, [Itô 적분](ito-integral.md)은 "martingale 변환"의 연속시간 판이다. 금융의 무차익 가격결정은 할인된 가격과정을 martingale 로 만드는 측도의 존재로 서술된다.

# 연관 문서

## 선수지식

- [조건부 기댓값](conditional-expectation.md)

## 더 알아보기

### 정지시간

- [Wald 항등식](wald-identity.md)
- [Penney 게임](penney-game.md)
- [최적 정지](optimal-stopping.md)
- [Wright–Fisher 모형](wright-fisher-model.md)

### 분해와 극한

- [Doob 분해](doob-decomposition.md)
- [확률근사](stochastic-approximation.md)
- [Pólya 항아리](polya-urn.md)
- [Kipnis–Varadhan 정리](kipnis-varadhan-theorem.md)

### 집중

- [Azuma–Hoeffding 부등식](azuma-hoeffding-inequality.md)

### 연속시간

- [Brown 운동](brownian-motion.md)

### 주변분포가 정해진 결합

- [Martingale 최적 수송](martingale-optimal-transport.md)

### 영집합과 무작위성

- [Ville 정리](ville-theorem.md)

#probability #measure_theory #statistics
