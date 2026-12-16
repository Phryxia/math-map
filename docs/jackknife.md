# Jackknife

# 개요

**Jackknife(jackknife resampling)** 는 표본에서 관측값을 하나씩 빼고 추정량을 다시 계산해, 그 값들의 차이로 추정량의 치우침과 분산을 추정하는 방법이다. 관측값 $1, 2, 6$ 으로 평균의 제곱을 추정하려고 표본평균 $3$ 을 제곱한 $9$ 를 쓰면, 이 값은 평균적으로 참값보다 크게 나온다. Jackknife 는 한 점씩 뺀 세 표본의 계산값 $16, 12.25, 2.25$ 를 보고 얼마나 크게 나오는지를 추정해 그만큼 뺀다.

# 직관

관측값 $1, 2, 6$ 이 평균 $\mu$, 분산 $\sigma^2$ 인 분포에서 독립으로 나왔고 $\mu^2$ 을 추정한다. 표본평균 $\bar X=3$ 을 제곱한 $\bar X^2=9$ 는 평균적으로 $\mu^2$ 보다 크다. $\mathbb E\lbrack\bar X^2\rbrack=\mu^2+\sigma^2/n$ 이므로 치우침은 $\sigma^2/n$ 이고 표본 크기 $n$ 에 반비례한다.

치우침이 $a/n$ 꼴이면 표본이 하나 적은 추정량의 치우침은 $a/(n-1)$ 이다. 그래서 크기 $n-1$ 인 표본으로 계산한 값과 크기 $n$ 인 표본으로 계산한 값의 차이를 보면 $a$ 를 추정할 수 있다. 관측값을 하나씩 빼면 크기 $2$ 인 표본이 셋 생긴다.

| 뺀 값 | 남은 표본 | 평균 | 평균의 제곱 |
| ----- | --------- | ---- | ----------- |
| 1     | 2, 6      | 4    | 16          |
| 2     | 1, 6      | 3.5  | 12.25       |
| 6     | 1, 2      | 1.5  | 2.25        |

세 값의 평균은 $30.5/3\approx 10.17$ 이고 전체 표본의 $9$ 보다 $1.17$ 크다. 크기가 $3$ 에서 $2$ 로 줄 때 치우침은 $a/3$ 에서 $a/2$ 로 $a/6$ 만큼 늘어나므로 $a/6\approx 1.17$ 에서 $a\approx 7$ 이다. 크기 $3$ 의 치우침 $a/3\approx 2.33$ 을 $9$ 에서 빼면 $6.67$ 이 나온다.

이 값은 표본분산 $s^2=7$ 로 만든 불편 추정량 $\bar X^2-s^2/n=9-7/3$ 과 같다. Jackknife 는 치우침의 식을 모르는 채로 한 점씩 빼는 계산만으로 같은 보정을 했다.

# 정의

$X_1,\dots,X_n$ 은 독립이고 분포가 같은 표본이고 $\hat\theta=T_n(X_1,\dots,X_n)$ 은 모수 $\theta$ 의 추정량이다. $\mathbb E\lbrack\hat\theta\rbrack-\theta$ 를 $\hat\theta$ 의 **치우침(bias)** 이라 한다.

## 한 점 뺀 추정값

$X_i$ 를 뺀 나머지 $n-1$ 개로 계산한 값을 $\hat\theta_{(i)}$ 로 쓰고, 그 평균을 다음 값 $\hat\theta_{(\cdot)}$ 로 쓴다.

$$
\hat\theta_{(\cdot)}=\frac1n\sum\hat\theta_{(i)}
$$

합은 $i=1$ 부터 $n$ 까지 걸친다. 직관 절의 예에서 $\hat\theta_{(1)}=16$, $\hat\theta_{(2)}=12.25$, $\hat\theta_{(3)}=2.25$ 이고 $\hat\theta_{(\cdot)}\approx 10.17$ 이다.

## 치우침 보정

**Jackknife 치우침 추정량(jackknife bias estimate)** 과 **jackknife 추정량(jackknife estimator)** 은 다음 두 값이다[^1].

$$
\begin{gathered}
\widehat{\mathrm{bias}}=(n-1)\bigl(\hat\theta_{(\cdot)}-\hat\theta\bigr)\cr
\hat\theta_J=\hat\theta-\widehat{\mathrm{bias}}
\end{gathered}
$$

예에서 $\widehat{\mathrm{bias}}=2\times 1.17\approx 2.33$ 이고 $\hat\theta_J\approx 6.67$ 이다. 직관 절의 $a/6$ 계산과 같은 식이다.

$\tilde\theta_i=n\hat\theta-(n-1)\hat\theta_{(i)}$ 를 **유사값(pseudo-value)** 이라 한다. 유사값의 평균이 $\hat\theta_J$ 다. 예의 유사값은 $27-32=-5$, $27-24.5=2.5$, $27-4.5=22.5$ 이고 평균은 $20/3\approx 6.67$ 이다.

## 분산 추정

**Jackknife 분산 추정량(jackknife variance estimate)** 은 다음 값이다[^2].

$$
v_J=\frac{n-1}n\sum\bigl(\hat\theta_{(i)}-\hat\theta_{(\cdot)}\bigr)^2
$$

합은 $i=1$ 부터 $n$ 까지 걸친다. $v_J$ 는 유사값의 표본분산을 $n$ 으로 나눈 것과 같다. 예에서 $\hat\theta_{(i)}-\hat\theta_{(\cdot)}$ 는 약 $5.83$, $2.08$, $-7.92$ 이고 제곱의 합은 약 $101.04$ 이므로 $v_J\approx 67.4$ 다.

# 성질

## 1/n 치우침의 제거

추정량의 기댓값이 다음 식으로 전개되면 $\hat\theta_J$ 의 치우침은 $O(n^{-2})$ 이다.

$$
\mathbb E\lbrack\hat\theta\rbrack=\theta+\frac an+\frac b{n^2}+O(n^{-3})
$$

증명은 $\hat\theta_{(i)}$ 가 크기 $n-1$ 인 표본의 추정량이라는 데서 시작한다. 그래서 다음 등식이 성립한다.

$$
\mathbb E\lbrack\hat\theta_{(\cdot)}\rbrack=\theta+\frac a{n-1}+\frac b{(n-1)^2}+O(n^{-3})
$$

그러면 $\hat\theta_J=n\hat\theta-(n-1)\hat\theta_{(\cdot)}$ 에 넣어 $a$ 항이 상쇄되고 다음 식이 남는다.

$$
\mathbb E\lbrack\hat\theta_J\rbrack-\theta=\frac bn-\frac b{n-1}+O(n^{-2})=-\frac b{n(n-1)}+O(n^{-2})
$$

치우침이 정확히 $a/n$ 이면 $\hat\theta_J$ 는 불편이다. $\bar X^2$ 이 이 경우이고 $\hat\theta_J=\bar X^2-s^2/n$ 이 된다.

## 표본평균에 대한 일치

$\hat\theta=\bar X$ 이면 $\hat\theta_{(i)}-\hat\theta_{(\cdot)}=-(X_i-\bar X)/(n-1)$ 이다. 이것을 $v_J$ 의 식에 넣으면 다음 등식이 나온다.

$$
v_J=\frac{1}{n(n-1)}\sum(X_i-\bar X)^2=\frac{s^2}n
$$

합은 $i=1$ 부터 $n$ 까지 걸친다. 표본평균의 분산에 대한 표준적인 추정량과 같다.

## 매끄러운 함수에 대한 일치성

$\hat\theta=g(\bar X)$ 이고 $g$ 가 평균에서 연속 미분가능하면 $n v_J$ 는 [델타 방법](delta-method.md)의 점근 분산 $g'(\mu)^2\sigma^2$ 으로 확률수렴한다[^3]. 평균 벡터의 매끄러운 함수로 적히는 상관계수, 비율, 분산비가 이 경우다.

## 표본 중위수에서 실패하는 경우

$\hat\theta$ 가 표본 중위수이면 $v_J$ 는 일치 추정량이 아니다. 한 점을 빼도 중위수는 가운데 두 순서통계량 가운데 하나로만 바뀌므로 $\hat\theta_{(i)}$ 가 값을 둘만 취한다. B. Efron 은 $n v_J$ 를 점근 분산으로 나눈 비가 상수가 아니라 자유도 $2$ 인 카이제곱 분포를 $2$ 로 나눈 값의 제곱으로 분포수렴함을 보였다[^4]. 관측값을 $d$ 개씩 빼고 $d/\sqrt n\to\infty$, $n-d\to\infty$ 로 두면 이 문제가 사라진다[^5].

## 과대 추정

$T_{n-1}$ 이 대칭 통계량이면 $\mathbb E\lbrack v_J\rbrack\ge\mathrm{Var}(T_{n-1})$ 이다[^6]. [Efron–Stein 부등식](efron-stein-inequality.md)이 이 부등식의 한 형태이고, jackknife 분산 추정량은 평균적으로 분산을 작게 추정하지 않는다.

# 활용

- [붓스트랩](bootstrap.md)의 BCa 구간. 가속 상수를 $\hat\theta_{(i)}-\hat\theta_{(\cdot)}$ 의 세제곱 합과 제곱 합의 비로 계산한다. B. Efron 은 jackknife 가 붓스트랩 분산을 추정량의 일차 근사로 계산한 것임을 보였다.
- 표본조사의 [비 추정량](ratio-estimator.md). 두 표본평균의 비 $\bar Y/\bar X$ 는 $1/n$ 차수의 치우침이 있고, M. H. Quenouille 은 이것을 줄이려고 jackknife 를 제안했다[^1].
- [교차검증](cross-validation.md). 한 점씩 빼고 모형을 다시 맞추는 계산 구조가 같고, 교차검증은 그 결과로 예측 오차를 추정한다.
- [영향함수](influence-function.md)의 추정. $(n-1)(\hat\theta-\hat\theta_{(i)})$ 는 관측값 $X_i$ 가 추정값을 움직이는 정도의 추정값이고, 이상값 진단에 쓴다.

[^1]: M. H. Quenouille, "Notes on bias in estimation", *Biometrika* 43 (1956), 353–360.

[^2]: J. W. Tukey, "Bias and confidence in not-quite large samples", *Annals of Mathematical Statistics* 29 (1958), 614.

[^3]: R. G. Miller, "The jackknife — a review", *Biometrika* 61 (1974), 1–15.

[^4]: B. Efron, *The Jackknife, the Bootstrap and Other Resampling Plans*, SIAM, 1982. 3장.

[^5]: J. Shao, C. F. J. Wu, "A general theory for jackknife variance estimation", *Annals of Statistics* 17 (1989), 1176–1197.

[^6]: B. Efron, C. Stein, "The jackknife estimate of variance", *Annals of Statistics* 9 (1981), 586–596.

# 연관 문서

## 선수지식

- [델타 방법](delta-method.md)

## 더 알아보기

아직 연결한 문서가 없다.

#statistics #probability
