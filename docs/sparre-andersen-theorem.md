# Sparre Andersen 정리

# 개요

**Sparre Andersen 정리(Sparre Andersen theorem)** 는 걸음의 분포가 $0$ 에 대해 대칭이고 연속이면, 무작위 걷기가 처음 $n$ 걸음 동안 줄곧 양수에 머물 확률이 걸음의 분포와 상관없이 $\binom{2n}{n}4^{-n}$ 이라는 정리다. 매일의 가격 변동이 $-1$ 과 $1$ 사이에서 고르게 나오는 경우와 정규분포를 따르는 경우 모두, 이틀 연속 누적 변동이 양수일 확률은 동전 던지기와 같은 $3/8$ 이다.

이 정리는 [아크사인 법칙](arcsine-law.md)이 동전 던지기에서 구한 양의 시간 분포를, 대칭이고 연속인 모든 걸음 분포로 그대로 옮긴다.

# 직관

첫날 변동 $X_1$ 과 둘째 날 변동 $X_2$ 가 독립이고 $\lbrack -1,1\rbrack$ 에서 고르게 나온다고 하자. $X_1\gt 0$ 일 확률은 $1/2$ 이다. 첫날 변동이 $x\gt 0$ 이면, 이틀 합이 양수인 것은 $X_2\gt -x$ 인 것과 같다. 길이 $2$ 인 구간 $\lbrack -1,1\rbrack$ 가운데 $-x$ 보다 큰 부분의 길이가 $1+x$ 이므로 그 확률은 $(1+x)/2$ 다.

$x$ 는 $(0,1)$ 에서 고르게 나오므로 $(1+x)/2$ 의 평균은 $x$ 에 평균 $1/2$ 을 넣은 $3/4$ 이다. 그래서 두 누적 변동이 모두 양수일 확률은 다음과 같다.

$$
\frac12\cdot\frac34=\frac38
$$

걸음이 표준정규분포이면 첫날 누적과 이틀 누적의 쌍은 이변량 정규분포다. 둘의 공분산은 $1$, 분산은 $1$ 과 $2$ 라서 상관계수는 $1/\sqrt2$ 다. 상관계수가 $\rho$ 인 두 좌표가 모두 양수일 확률의 공식에 넣으면 다음이 나온다.

$$
\begin{aligned}
\frac14+\frac{1}{2\pi}\arcsin\frac{1}{\sqrt2}
&=\frac14+\frac{1}{2\pi}\cdot\frac\pi4\cr
&=\frac38
\end{aligned}
$$

$\pm 1$ 걸음의 [무작위 걷기](random-walks.md)에서는 길이 $4$ 경로가 줄곧 위에 있을 확률이 $3/8$ 이었다. 연속 분포의 걷기는 $2$ 걸음에서 같은 $3/8$ 이 나오고, 이 일치가 모든 $n$ 에서 성립한다는 것이 이 정리다. 동전 걷기는 $0$ 에 닿을 수 있어 걸음 수가 두 배로 세어지지만, 연속 분포에서는 정확히 $0$ 에 닿을 확률이 $0$ 이다.

# 정의

$X_1,X_2,\dots$ 가 독립이고 같은 분포를 따르며, 그 분포가 연속이고 $0$ 에 대해 대칭이라 하자. $S_0=0$ 이고 $k\ge 1$ 에서 $S_k$ 는 처음 $k$ 걸음의 합이다. 이 수열이 걷기다. 직관 절의 균등분포와 정규분포가 이 조건을 만족한다.

아크사인 법칙 문서의 값을 다음처럼 쓴다.

$$
u_{2n}=\binom{2n}{n}4^{-n}
$$

$u_0=1$, $u_2=1/2$, $u_4=3/8$, $u_6=5/16$ 이다.

$n$ 걸음 가운데 $S_k\gt 0$ 인 $k\in\lbrace 1,\dots,n\rbrace$ 의 개수를 **양수 횟수(number of positive partial sums)** $N_n$ 이라 한다.

# 성질

## Sparre Andersen 의 생성함수 항등식

걸음의 분포가 독립이고 같기만 하면 다음이 성립한다.[^1]

$$
\begin{aligned}
&\sum_{n\ge 0}s^n\Pr\lbrack S_1\gt 0,\dots,S_n\gt 0\rbrack\cr
&=\exp\Bigl(\sum_{n\ge 1}\frac{s^n}{n}\Pr\lbrack S_n\gt 0\rbrack\Bigr)
\end{aligned}
$$

좌변은 걷기가 줄곧 양수에 머무는 확률들의 [생성함수](generating-functions.md)이고, 우변은 각 시각 하나에서 양수일 확률만으로 정해진다. 경로 전체에 걸친 사건이 한 시각의 사건들로 정해진다는 점이 이 항등식의 놀라운 부분이다. 증명은 걸음의 순서를 순환 이동한 $n$ 개의 수열을 함께 세는 조합적 보조정리를 쓴다.[^1]

## 분포에 의존하지 않는 생존 확률

대칭이고 연속인 걸음이면 다음이 성립한다.

$$
\Pr\lbrack S_1\gt 0,\dots,S_n\gt 0\rbrack=u_{2n}
$$

증명의 요지. 대칭이고 연속이면 $S_n$ 도 대칭이고 $0$ 에 놓일 확률이 $0$ 이라 $\Pr\lbrack S_n\gt 0\rbrack=1/2$ 이다. 그러면 항등식의 우변이 걸음의 분포와 상관없이 정해진다.

$$
\begin{aligned}
\exp\Bigl(\frac12\sum_{n\ge 1}\frac{s^n}{n}\Bigr)
&=\exp\Bigl(-\frac12\log(1-s)\Bigr)\cr
&=(1-s)^{-1/2}
\end{aligned}
$$

이것을 이항급수로 펼친 $s^n$ 의 계수가 $u_{2n}$ 이다. 예를 들어 $s^2$ 의 계수는 $\frac12\cdot\frac32/2=3/8$ 이다. $n$ 이 크면 [Stirling 공식](stirling-formula.md)으로 $u_{2n}\approx 1/\sqrt{\pi n}$ 이고, $100$ 걸음 동안 줄곧 양수일 확률은 약 $0.056$ 이다.

## 양수 횟수의 분포

같은 조건에서 $k=0,\dots,n$ 에 대해 다음이 성립한다.[^1]

$$
\Pr\lbrack N_n=k\rbrack=u_{2k}\thinspace u_{2n-2k}
$$

이 값은 아크사인 법칙 문서의 이산 아크사인 분포와 같다. $n\to\infty$ 이면 양수인 시간의 비율 $N_n/n$ 의 분포가 아크사인 분포로 수렴한다. 직관 절의 $n=2$ 에서 표로 보면 다음과 같다.

| 양수 횟수 | 확률 |
| - | - |
| 2 | $u_4u_0=3/8$ |
| 1 | $u_2u_2=1/4$ |
| 0 | $u_0u_4=3/8$ |

양 끝이 가운데보다 크다. 걷기가 한쪽에 오래 머무는 경향이 있다는 아크사인 법칙의 모습이 두 걸음에서도 보인다.

## 동치 원리

걸음이 독립이고 같은 분포를 따르면, 분포가 대칭이 아니어도 $N_n$ 은 $S_0,\dots,S_n$ 가운데 최댓값이 처음 나오는 시각과 같은 분포를 따른다. 이것을 Sparre Andersen 의 동치 원리(equivalence principle)라 한다.[^1] 양수 횟수는 경로 전체를 보아야 정해지고 최댓값의 시각은 한 시각으로 정해지지만, 두 값의 분포가 같다.

# 활용

- 기록 통계. 걸음을 뒤에서부터 다시 더하면, $S_n$ 이 $S_0,\dots,S_n$ 의 유일한 최댓값인 사건이 뒤집은 걷기가 줄곧 양수인 사건과 같다. 그래서 그 확률이 $u_{2n}$ 이고, $n$ 걸음 동안 나오는 새 기록 수의 기댓값은 $u_0$ 부터 $u_{2n}$ 까지의 합이다. 이 합은 대략 $2\sqrt{n/\pi}$ 이라 $100$ 걸음에서 약 $11$ 번이다.
- 지속 확률(persistence probability). 통계물리에서 대칭 잡음으로 움직이는 입자가 원점의 한쪽에 머무는 확률이 $n^{-1/2}$ 꼴로 줄어든다는 것을 잡음의 분포 없이 얻는다.
- 분포 무관 검정. 대칭이고 연속인 영가설 아래에서 누적합이 양수인 횟수의 분포가 정확히 알려져 있으므로, 그 횟수를 검정 통계량으로 쓸 수 있다.

[^1]: W. Feller, *An Introduction to Probability Theory and Its Applications*, Vol. II, 2nd ed., Wiley, 1971, 12 장 7 절; E. Sparre Andersen, "On the fluctuations of sums of random variables", *Mathematica Scandinavica* 1 (1953), 263–285, 2 (1954), 195–223.

# 연관 문서

## 선수지식

- [아크사인 법칙](arcsine-law.md)
- [무작위 걷기](random-walks.md)

## 더 알아보기

- [무작위 걷기의 Wiener–Hopf 분해](random-walk-wiener-hopf.md)

#probability #combinatorics #statistics
