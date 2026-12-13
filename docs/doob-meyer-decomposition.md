# Doob–Meyer 분해

# 개요

**Doob–Meyer 분해(Doob–Meyer decomposition)** 는 시간이 연속으로 흐르는 확률과정을 공정한 내기 부분과 바로 앞까지의 정보로 미리 알 수 있는 증가 부분의 합으로 나누는 방법이다. 손님이 시간당 평균 $\lambda$ 명씩 무작위로 도착하는 가게에서 시각 $t$ 까지의 손님 수 $N_t$ 는 늘기만 하므로 공정한 내기가 아니다. 시각을 이산으로 끊으면 [Doob 분해](doob-decomposition.md)가 추세를 떼어 내지만, 시각이 연속이면 "한 걸음 전" 이 없어 같은 식을 쓸 수 없다. Doob–Meyer 분해는 이산 분해를 시간 간격을 줄여 가며 극한으로 보내 $N_t$ 에서 추세 $\lambda t$ 를 떼어 내고, 이 추세가 하나로 정해지는 조건을 준다.

# 직관

손님 수 $N_t$ 는 [Poisson 과정](poisson-process.md)이다. 시각 $s$ 까지의 도착 기록을 $\mathcal F_s$ 로 쓰면 $s$ 와 $t$ 사이의 도착 수는 과거와 독립이고 평균이 $\lambda(t-s)$ 이므로 다음이 성립한다.

$$
\mathbb E\lbrack N_t\mid\mathcal F_s\rbrack=N_s+\lambda(t-s)
$$

시간을 길이 $h$ 의 칸으로 끊고 시각 $0, h, 2h, \dots$ 에서만 보면, Doob 분해의 보정항은 칸마다 다음 조건부 기댓값만큼 붙는다.

$$
\mathbb E\lbrack N_{(j+1)h}-N_{jh}\mid\mathcal F_{jh}\rbrack=\lambda h
$$

그래서 시각 $kh$ 의 보정항은 $k\cdot\lambda h=\lambda kh$ 이다. $h$ 와 무관하게 보정항이 $\lambda t$ 이므로 $h\to 0$ 의 극한에서 $N_t=(N_t-\lambda t)+\lambda t$ 이다. $N_t-\lambda t$ 가 martingale 인 것은 첫 식에서 $\lambda t$ 를 빼면 보인다.

$$
\begin{aligned}
\mathbb E\lbrack N_t-\lambda t\mid\mathcal F_s\rbrack&=N_s+\lambda(t-s)-\lambda t\cr
&=N_s-\lambda s
\end{aligned}
$$

분해가 하나로 정해지려면 증가 부분에 조건이 있어야 한다. $M_t=0$, $A_t=N_t$ 로 두어도 $N_t=M_t+A_t$ 는 martingale 과 증가과정의 합이다. 이산 분해에서는 $A_n$ 이 시각 $n-1$ 까지의 정보로 정해져야 한다는 조건이 이런 분해를 막았다. $N_t$ 는 손님이 도착하는 순간 뛰고, 그 순간은 바로 앞까지의 기록으로 알 수 없다. $\lambda t$ 는 미리 정해져 있다. 연속시간에서는 이 차이를 예측 가능성이라는 조건으로 적는다.

# 정의

## 연속시간 과정

$(\Omega,\mathcal F,P)$ 위의 **여과(filtration)** $(\mathcal F_t)\_{t\ge 0}$ 는 시각에 따라 커지는 $\sigma$ 대수의 족이다. 과정 $(X_t)$ 의 경로가 모든 시각에서 오른쪽으로 연속이면 **우연속(right-continuous)** 이라 한다. 확률변수 $\tau\ge 0$ 이 모든 $t$ 에서 $\lbrace\tau\le t\rbrace\in\mathcal F_t$ 를 만족하면 **정지시간(stopping time)** 이다. 직관 절에서 $k$ 번째 손님이 도착하는 시각은 정지시간이다.

## 예측 가능 증가과정

여과에 적합하고 경로가 왼쪽으로 연속인 과정들이 $\lbrack 0,\infty)\times\Omega$ 위에 생성하는 $\sigma$ 대수를 **예측 가능 $\sigma$ 대수(predictable $\sigma$-algebra)** 라 하고, 이에 대해 가측인 과정을 **예측 가능(predictable)** 하다고 한다. 왼쪽으로 연속인 경로의 시각 $t$ 의 값은 $t$ 직전의 값들로 정해지므로, 예측 가능한 과정은 바로 앞까지의 정보로 정해진다. 직관 절의 $\lambda t$ 는 결정론적이고 연속이므로 예측 가능하고, $N_t$ 는 예측 가능하지 않다.

$A_0=0$ 이고 경로가 우연속이며 증가하고 예측 가능한 과정 $(A_t)$ 를 **예측 가능 증가과정(predictable increasing process)** 이라 한다. $\mathbb E\lbrack A_\infty\rbrack\lt\infty$ 이면 적분 가능하다고 한다. 여기서 $A_\infty=\lim_{t\to\infty}A_t$ 다.

## 류 (D)

우연속 과정 $(X_t)$ 에 대해 모든 유한 정지시간 $\tau$ 에서의 값의 족 $\lbrace X_\tau\rbrace$ 가 [균등적분가능](uniform-integrability.md)하면 $(X_t)$ 가 **류 (D)(class (D))** 에 속한다고 한다.

## 분해 정리

$(X_t)$ 가 류 (D) 에 속하는 우연속 submartingale 이면 다음을 만족하는 균등적분가능한 우연속 martingale $(M_t)$ 와 적분 가능한 예측 가능 증가과정 $(A_t)$ 가 존재한다[^1][^2].

$$
X_t=X_0+M_t+A_t,\qquad M_0=A_0=0
$$

이 분해는 확률 $1$ 로 모든 $t$ 에서 같다는 뜻에서 유일하다. $(A_t)$ 를 $(X_t)$ 의 **보정항(compensator)** 이라 한다. 직관 절의 $N_t$ 는 $\lbrack 0,T\rbrack$ 로 시간을 제한하면 류 (D) 에 속하고 보정항이 $\lambda t$ 다. $N$ 은 증가하므로 $T$ 이하의 정지시간 $\tau$ 에서 $0\le N_\tau\le N_T$ 이고, $N_T$ 가 적분 가능하므로 $\lbrace N_\tau\rbrace$ 는 하나의 적분 가능한 변수로 눌려 균등적분가능하다.

# 성질

## 류 (D) 의 필요성

분해 $X_t=X_0+M_t+A_t$ 가 균등적분가능한 $M$ 과 적분 가능한 $A$ 로 존재하면 $(X_t)$ 는 류 (D) 에 속한다. 선택적 정지 정리로 $M_\tau=\mathbb E\lbrack M_\infty\mid\mathcal F_\tau\rbrack$ 이므로 $\lbrace M_\tau\rbrace$ 는 균등적분가능하고, $0\le A_\tau\le A_\infty$ 이므로 $\lbrace A_\tau\rbrace$ 도 그렇다. 그래서 류 (D) 는 이런 분해가 존재할 필요충분조건이다.

## 유일성

두 분해가 있으면 $M_t-M_t'=A_t'-A_t$ 는 시각 $0$ 에서 $0$ 인 martingale 이고 예측 가능하며 경로가 유계변동이다. 이런 martingale 은 확률 $1$ 로 상수 $0$ 이다[^3]. 예측 가능성이 빠지면 직관 절의 $N_t=0+N_t$ 처럼 유일성이 깨진다.

## 이산 분해의 극한

$\lbrack 0,T\rbrack$ 를 $2^n$ 칸으로 나눈 시각에서만 $X$ 를 보고 Doob 분해의 보정항 $A^{(n)}$ 을 만든다. 류 (D) 조건에서 $\lbrace A^{(n)}\_T\rbrace\_n$ 이 균등적분가능함이 증명되고, 균등적분가능성 문서의 Dunford–Pettis 정리로 $L^1$ 에서 약하게 수렴하는 부분열이 존재한다. 그 극한에서 얻는 과정이 보정항이다[^4]. 직관 절의 Poisson 과정은 모든 $n$ 에서 $A^{(n)}$ 이 $\lambda t$ 와 칸의 끝점에서 같아 극한이 바로 보인다.

## 보정항의 연속성

보정항 $A$ 의 경로가 연속인 것과, 증가하며 $\tau$ 로 수렴하는 모든 정지시간열 $\tau_n$ 에서 $\mathbb E\lbrack X_{\tau_n}\rbrack\to\mathbb E\lbrack X_\tau\rbrack$ 인 것이 동치다[^3]. Poisson 과정은 도착 시각을 미리 다가가는 정지시간열로 맞힐 수 없어 이 조건을 만족하고, 보정항 $\lambda t$ 는 연속이다.

## 예측 가능 2차 변동

경로가 연속이고 $\mathbb E\lbrack M_T^2\rbrack\lt\infty$ 인 martingale $(M_t)$ 에서는 Doob 의 $L^2$ 최대부등식으로 $\sup_{t\le T}M_t^2$ 이 적분 가능하므로, $M_t^2$ 은 $\lbrack 0,T\rbrack$ 위에서 류 (D) 에 속하는 submartingale 이다. 그 보정항을 $\langle M\rangle_t$ 로 쓰고 $M$ 의 **2차 변동(quadratic variation)** 이라 한다. Doob 분해의 예측 가능 2차 변동이 연속시간으로 옮겨진 것이고, [Brown 운동](brownian-motion.md)에서는 $B_t^2-t$ 가 martingale 이므로 $\langle B\rangle_t=t$ 다. $B_t=B_s+(B_t-B_s)$ 로 나누어 제곱하면, 증분이 $\mathcal F_s$ 와 독립이고 평균 $0$, 분산 $t-s$ 이므로 교차항의 조건부 기댓값이 $0$ 이다.

$$
\begin{aligned}
\mathbb E\lbrack B_t^2\mid\mathcal F_s\rbrack&=B_s^2+2B_s\thinspace\mathbb E\lbrack B_t-B_s\rbrack+\mathbb E\lbrack(B_t-B_s)^2\rbrack\cr
&=B_s^2+(t-s)
\end{aligned}
$$

양변에서 $t$ 를 빼면 $\mathbb E\lbrack B_t^2-t\mid\mathcal F_s\rbrack=B_s^2-s$ 이다.

# 활용

- [Itô 적분](ito-integral.md). Brown 운동 대신 연속 martingale $M$ 에 대해 적분할 때 등거리 등식 $\mathbb E\lbrack(\int_0^T H\thinspace dM)^2\rbrack=\mathbb E\lbrack\int_0^T H^2\thinspace d\langle M\rangle\rbrack$ 의 오른쪽 측도가 보정항 $\langle M\rangle$ 이다.
- [Burkholder–Davis–Gundy 부등식](burkholder-davis-gundy-inequality.md)의 연속시간 판은 최대함수를 보정항 $\langle M\rangle_T$ 로 위아래에서 막는다.
- [Poisson 과정](poisson-process.md)과 계수과정(counting process). 도착률이 시각과 과거에 따라 바뀌는 계수과정 $N_t$ 의 보정항 $\int_0^t\lambda_s\thinspace ds$ 가 도착률을 정의한다. 생존분석(survival analysis)의 [Nelson–Aalen 추정량](nelson-aalen-estimator.md)과 [로그순위 검정](log-rank-test.md)의 점근 분포가 $N_t$ 에서 보정항을 뺀 martingale 에 [중심극한정리](central-limit-theorem.md)를 써서 유도된다.

[^1]: P.-A. Meyer, A decomposition theorem for supermartingales, Illinois Journal of Mathematics 6 (1962), 193–205.
[^2]: P.-A. Meyer, Decomposition of supermartingales: the uniqueness theorem, Illinois Journal of Mathematics 7 (1963), 1–17.
[^3]: I. Karatzas, S. E. Shreve, Brownian Motion and Stochastic Calculus, 2nd ed., Springer (1991), Section 1.4.
[^4]: K. M. Rao, On decomposition theorems of Meyer, Mathematica Scandinavica 24 (1969), 66–78.

# 연관 문서

## 선수지식

- [Doob 분해](doob-decomposition.md)
- [균등적분가능성](uniform-integrability.md)

## 더 알아보기

- [Semimartingale](semimartingales.md)
- [Nelson–Aalen 추정량](nelson-aalen-estimator.md)

#probability #measure_theory #statistics
