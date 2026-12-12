# Heath–Jarrow–Morton 체계

# 개요

**Heath–Jarrow–Morton 체계(Heath–Jarrow–Morton framework)** 는 단기 금리 하나 대신 오늘 시장에서 보이는 선도금리 곡선 전체를 무작위로 움직이는 대상으로 두는 금리 모형의 틀이다. [Vasicek 모형](vasicek-model.md)처럼 단기 금리만 모형으로 두면, 모형이 내는 수익률 곡선이 오늘 시장의 곡선과 맞지 않는다. 이 체계는 오늘의 곡선을 그대로 출발점으로 삼고 곡선의 흔들림만 정한다. 차익거래가 없으려면 곡선의 표류가 흔들림의 크기로 정해진다는 조건 하나가 나온다.

# 직관

오늘 1 년 뒤, 5 년 뒤, 10 년 뒤에 시작하는 짧은 기간의 금리, 곧 선도금리가 2%, 3%, 3.5% 라 하자. 이 곡선이 앞으로 무작위로 위아래로 움직인다고 보고, 모든 만기의 선도금리가 같은 잡음을 연 1% 의 크기로 받는다고 하자.

곡선의 움직임에서 흔들림만 정하고 표류를 마음대로 정하면, 만기가 다른 할인채를 사고팔아 위험 없이 돈을 버는 조합이 생긴다. 할인채 가격은 선도금리를 만기까지 더한 값의 지수이므로, 선도금리의 흔들림이 할인채 가격에서 볼록성 효과를 낸다. 그 효과를 상쇄하려면 만기 $T$ 의 선도금리가 위험중립 측도 아래에서 연 $0.01^2\times T$ 의 표류를 가져야 한다. 10 년 만기 선도금리의 표류는 연 0.1%p 다.

# 정의

## 선도금리와 할인채

시각 $t$ 에서 본 만기 $T$ 의 순간 선도금리를 $f(t,T)$ 라 한다. 할인채 가격과 단기 금리는 다음으로 정해진다.

$$
P(t,T)=\exp\Bigl(-\int_t^Tf(t,u)\thinspace du\Bigr),\qquad r_t=f(t,t)
$$

## Heath–Jarrow–Morton 모형

만기 $T$ 마다 선도금리가 다음을 따르는 모형을 Heath–Jarrow–Morton 모형이라 한다.[^1]

$$
df(t,T)=\alpha(t,T)\thinspace dt+\sigma(t,T)\thinspace dW_t
$$

출발점 $f(0,T)$ 는 오늘 시장의 선도금리 곡선이다. $\sigma(t,T)$ 는 만기 $T$ 의 선도금리가 받는 흔들림의 크기다. 직관 절의 예는 $\sigma(t,T)=0.01$ 이다.

# 성질

## 무차익 표류 조건

위험중립 측도 아래에서 모든 할인채의 할인된 가격 $P(t,T)/\exp(\int_0^tr\_s\thinspace ds)$ 가 [Martingale](martingales.md) 일 필요충분조건은 다음이다.[^1]

$$
\alpha(t,T)=\sigma(t,T)\int_t^T\sigma(t,u)\thinspace du
$$

증명의 요지. [Itô 적분](ito-integral.md)의 공식으로 $\log P(t,T)$ 를 미분하면 $dt$ 의 계수가 $r\_t-\int_t^T\alpha(t,u)du$, $dW$ 의 계수가 $-\int_t^T\sigma(t,u)du$ 다. 할인된 가격의 표류가 $0$ 이려면 다음이 성립해야 하고, 이것을 $T$ 로 미분하면 위 식이 나온다.

$$
\int_t^T\alpha(t,u)\thinspace du=\frac{1}{2}\Bigl(\int_t^T\sigma(t,u)\thinspace du\Bigr)^2
$$

따라서 모형은 흔들림 $\sigma$ 와 오늘의 곡선 $f(0,\cdot)$ 만으로 정해진다. 측도를 바꾸는 것은 [Girsanov 정리](girsanov.md)가 다룬다.

## 흔들림이 상수인 경우

$\sigma(t,T)=\sigma$ 이면 $\alpha(t,T)=\sigma^2(T-t)$ 이고 다음이 나온다.

$$
f(t,T)=f(0,T)+\sigma^2t\Bigl(T-\frac{t}{2}\Bigr)+\sigma W_t
$$

$T=t$ 로 두면 단기 금리가 $r\_t=f(0,t)+\frac{1}{2}\sigma^2t^2+\sigma W\_t$ 이고, 이것을 Ho–Lee 모형(Ho–Lee model)이라 한다.

## Hull–White 모형과의 관계

$\sigma(t,T)=\sigma e^{-\kappa(T-t)}$ 로 두면 단기 금리가 $dr\_t=(\vartheta(t)-\kappa r\_t)dt+\sigma dW\_t$ 를 따르고, 이것은 Vasicek 모형 문서의 Hull–White 판본이다. $\vartheta$ 는 오늘의 곡선에서 정해진다.

## Markov 성

$\sigma(t,T)$ 가 일반적이면 단기 금리 $r\_t$ 는 Markov 과정이 아니고, 곡선 전체를 상태로 들고 다녀야 한다. $\sigma(t,T)$ 가 $t$ 의 함수와 $T$ 의 함수의 곱으로 갈라지면 유한 개의 상태 변수로 곡선이 정해진다.[^2]

# 활용

- 곡선 전체의 보정. 오늘의 곡선이 출발점이므로 할인채 가격이 자동으로 시장과 맞고, $\sigma$ 만 캡과 스왑션 가격에 맞춘다.
- 여러 요인. $W\_t$ 를 여러 차원으로 두어 곡선의 평행 이동, 기울기 변화, 휘어짐을 따로 흔든다. 각 요인의 무차익 표류 조건을 더한다.
- 시장 모형. 순간 선도금리 대신 실제로 거래되는 기간 금리를 두고 같은 조건을 쓰면, 캡렛 가격이 [Black 공식](black-formula.md)과 맞는 [LIBOR 시장 모형](libor-market-model.md)이 나온다.

[^1]: David Heath, Robert Jarrow, and Andrew Morton, "Bond pricing and the term structure of interest rates: a new methodology for contingent claims valuation", *Econometrica* 60 (1992), 77–105.
[^2]: Andrew Cheyette, "Term structure dynamics and mortgage valuation", *Journal of Fixed Income* 1 (1992), 28–41.

# 연관 문서

## 선수지식

- [Vasicek 모형](vasicek-model.md)

## 더 알아보기

- [LIBOR 시장 모형](libor-market-model.md)

#probability #analysis
