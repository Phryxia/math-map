# BMO martingale

# 개요

**BMO martingale(bounded mean oscillation martingale)** 은 어느 정지시간에서 보더라도 앞으로 쌓일 이차변동의 조건부 기댓값이 같은 상수 이하인 연속 martingale 이다. 측도를 바꾸는 [Girsanov 정리](girsanov.md)를 쓰려면 지수 martingale 이 진짜 martingale 이어야 하고, 그 확인에 흔히 쓰는 Novikov 조건은 이차변동 전체의 지수 적률을 요구한다. 끝값이 유계인 [후방 확률미분방정식](backward-sdes.md)의 해처럼 적분의 제곱 평균만 아는 과정에서는 이 적률을 직접 계산할 수 없다.

BMO 조건은 각 시각에서 남은 이차변동의 평균만 묻는다. 이 평균의 상한에서 지수 적률이 나오므로 지수 martingale 이 진짜 martingale 이 된다.

# 직관

[Brown 운동](brownian-motion.md) $W$ 를 $W_0=0$ 에서 출발시켜 처음 $\pm 1$ 에 닿는 시각 $\sigma$ 에 멈춘 $M_t=W_{t\wedge\sigma}$ 를 본다. 이차변동은 $\langle M\rangle_t=t\wedge\sigma$ 이고, 끝까지 쌓이는 양 $\langle M\rangle_\infty=\sigma$ 는 유계가 아니다.

$x\in(-1,1)$ 에서 출발한 Brown 운동이 $\pm 1$ 에 닿을 때까지 걸리는 평균 시간은 $1-x^2$ 이다. 그래서 정지시간 $\tau\le\sigma$ 까지 본 정보로 남은 이차변동의 평균은 $\mathbb E\lbrack\sigma-\tau\mid\mathcal F_\tau\rbrack=1-W_\tau^2\le 1$ 이다. 어느 시각에서 보아도 앞으로 쌓일 양의 평균이 $1$ 을 넘지 않는다.

같은 Brown 운동으로 $N_t=\int_0^{t}W_s\thinspace dW_s$ $(0\le t\le 1)$ 을 만들면 남은 이차변동의 평균은 $W_\tau^2(1-\tau)+\frac12(1-\tau)^2$ 이다. $W_\tau$ 가 크게 벗어난 경로에서는 이 값이 한없이 커진다. $M$ 은 BMO martingale 이고 $N$ 은 아니다.

# 정의

$M$ 을 $M_0=0$ 인 연속 [Martingale](martingales.md)이라 한다. 다음 값이 유한하면 $M$ 을 BMO martingale 이라 하고, 이 값을 $M$ 의 **BMO 노름(BMO norm)** 이라 한다.

$$
\Vert M\Vert\_{\mathrm{BMO}}=\sup_\tau\Bigl\Vert\mathbb E\bigl\lbrack\langle M\rangle_\infty-\langle M\rangle_\tau\bigm\vert\mathcal F_\tau\bigr\rbrack\Bigr\Vert_\infty^{1/2}
$$

상한은 모든 정지시간 $\tau$ 에 걸치고 $\Vert\cdot\Vert_\infty$ 는 확률변수의 본질적 상한이다. 시각이 $\lbrack 0,T\rbrack$ 이면 $\infty$ 를 $T$ 로 읽는다.

직관 절의 $M$ 은 $\tau=0$ 에서 남은 평균이 $1$ 이므로 $\Vert M\Vert\_{\mathrm{BMO}}=1$ 이다. $\int_0^tb_s\thinspace dW_s$ 에서 $\vert b\vert\le K$ 이고 시각이 $\lbrack 0,T\rbrack$ 이면 BMO 노름은 $K\sqrt T$ 이하다.

# 성질

## 에너지 부등식

BMO martingale $M$ 과 모든 정지시간 $\tau$, 자연수 $n$ 에 대해 다음이 성립한다[^1].

$$
\mathbb E\bigl\lbrack(\langle M\rangle_\infty-\langle M\rangle_\tau)^n\bigm\vert\mathcal F_\tau\bigr\rbrack\le n!\thinspace\Vert M\Vert\_{\mathrm{BMO}}^{2n}
$$

증명의 요지. $A_t=\langle M\rangle_t$ 로 두면 $(A_\infty-A_\tau)^n=n\int_\tau^\infty(A_\infty-A_s)^{n-1}dA_s$ 이고, 적분 안의 $(A_\infty-A_s)^{n-1}$ 을 $\mathcal F_s$ 조건부 기댓값으로 바꾼 뒤 $n$ 에 대한 귀납법을 쓴다.

## John–Nirenberg 부등식

$\lambda\Vert M\Vert\_{\mathrm{BMO}}^2\lt 1$ 이면 다음이 성립한다[^1].

$$
\mathbb E\bigl\lbrack e^{\lambda(\langle M\rangle_\infty-\langle M\rangle_\tau)}\bigm\vert\mathcal F_\tau\bigr\rbrack\le\frac{1}{1-\lambda\Vert M\Vert\_{\mathrm{BMO}}^2}
$$

지수함수를 급수로 펼쳐 에너지 부등식을 항마다 쓰면 등비급수가 된다. 직관 절의 $M$ 에서 $\lambda=\frac12$, $\tau=0$ 이면 오른쪽은 $2$ 이다. 실제 값은 $\mathbb E\lbrack e^{\sigma/2}\rbrack=1/\cos 1\approx 1.85$ 다. 이름은 해석학의 BMO 함수에 대한 같은 꼴의 부등식에서 왔다.

## Kazamaki 정리

$M$ 이 BMO martingale 이면 확률 지수 $\mathcal E(M)\_t=\exp(M_t-\frac12\langle M\rangle_t)$ 는 균등적분가능한 martingale 이다(Kazamaki)[^1].

$\Vert M\Vert\_{\mathrm{BMO}}^2\lt 2$ 이면 John–Nirenberg 부등식에서 $\lambda=\frac12$, $\tau=0$ 으로 Girsanov 정리 문서의 Novikov 조건이 바로 나온다. BMO 노름이 큰 경우는 Kazamaki 가 정지시간으로 구간을 나누어 증명했다. 직관 절의 $N$ 에 작은 상수 $\varepsilon$ 을 곱한 $\varepsilon N$ 은 Novikov 조건을 만족하지만 BMO martingale 이 아니므로, BMO 는 지수 martingale 이 진짜 martingale 이 되는 필요조건이 아니다.

## 측도변환 아래의 불변성

$dQ=\mathcal E(M)\_\infty\thinspace dP$ 로 측도를 바꾸면, $P$ 아래의 BMO martingale $N$ 에 대해 $\tilde N=N-\langle N,M\rangle$ 은 $Q$ 아래의 BMO martingale 이다[^1]. Girsanov 정리로 표류항을 지워도 BMO 성질이 남으므로 측도변환을 거듭해도 같은 추정을 쓴다.

## 역 Hölder 부등식

$M$ 이 BMO martingale 이면 $p\gt 1$ 과 상수 $C$ 가 있어 모든 정지시간 $\tau$ 에서 다음이 성립한다[^1].

$$
\mathbb E\Bigl\lbrack\Bigl(\frac{\mathcal E(M)\_\infty}{\mathcal E(M)\_\tau}\Bigr)^p\Bigm\vert\mathcal F_\tau\Bigr\rbrack\le C
$$

$\mathcal E(M)\_\infty$ 가 $L^p$ 에 들어가므로, $Q$ 아래의 적분가능성이 [Hölder 부등식](holder-inequality.md)으로 $P$ 아래의 적분가능성에서 나온다.

# 활용

- [이차 증가 후방 확률미분방정식](quadratic-bsdes.md). 유계인 해의 $\int Z\thinspace dW$ 가 BMO martingale 이고, 두 해의 차가 만족하는 선형 방정식의 $z$ 계수 $b$ 가 $\vert b\vert\le C(1+\vert Z\vert+\vert Z'\vert)$ 이므로 $\int b\cdot dW$ 도 BMO martingale 이다. Kazamaki 정리로 측도를 바꾸어 유일성과 비교 정리를 얻는다.
- 위험 중립 측도. 주가 모형의 위험의 시장 가격 $\theta$ 에 대해 $\int\theta\thinspace dW$ 가 BMO martingale 이면 $\mathcal E(-\int\theta\thinspace dW)$ 가 진짜 martingale 이어서 동치 martingale 측도가 존재한다.
- 해석학과의 대응. [실 Hardy 공간](real-hardy-spaces.md)의 쌍대가 BMO 함수 공간인 것과 같은 꼴로, $\mathbb E\lbrack\langle M\rangle_\infty^{1/2}\rbrack$ 가 유한한 연속 martingale 의 공간 $H^1$ 의 쌍대가 BMO martingale 의 공간이다.

[^1]: N. Kazamaki, *Continuous Exponential Martingales and BMO*, Lecture Notes in Mathematics 1579, Springer (1994).

# 연관 문서

## 선수지식

- [Girsanov 정리](girsanov.md)

## 더 알아보기

아직 연결한 문서가 없다.

#probability #analysis #measure_theory
