# LIBOR 시장 모형

# 개요

**LIBOR 시장 모형(LIBOR market model, LMM)** 은 정해진 기간에 적용될 선도금리 하나하나를 로그정규로 움직이게 둔 금리 모형이다. 이름의 LIBOR(London interbank offered rate)는 이 모형이 처음 다룬 3 개월, 6 개월 은행 간 금리다. 금리 캡은 1 년 뒤, 2 년 뒤처럼 시점이 다른 금리 각각에 대한 콜옵션의 묶음이고, 시장은 그 콜 하나하나를 [Black 공식](black-formula.md)으로 호가한다.

이 모형은 금리마다 그 금리가 표류 없이 움직이는 측도를 따로 잡아 그 호가를 그대로 재현한다. 여러 금리에 걸친 상품은 측도를 하나로 맞출 때 생기는 표류를 계산해 가격을 낸다.

# 직관

1 년 뒤부터 1 년 동안 적용될 금리 $L\_1$ 과 2 년 뒤부터 1 년 동안 적용될 금리 $L\_2$ 가 오늘 둘 다 3% 라 하자. 캡렛 하나는 1 년 뒤 정해지는 $L\_1$ 이 3% 를 넘으면 넘은 만큼을 2 년 시점에 지급한다.

만기 1 년, 2 년 할인채의 가격을 $P(t,1)$, $P(t,2)$ 라 하면 $L\_1=P(t,1)/P(t,2)-1$ 이다. 분자 $P(t,1)-P(t,2)$ 는 두 할인채를 사고판 묶음의 가격이므로, 가격을 만기 2 년 할인채의 몇 개분으로 재면 $L\_1$ 은 표류 없이 움직인다. 이 단위에서 $L\_1$ 을 변동성 20% 의 로그정규로 두면 캡렛 가격은 Black 공식으로 다음과 같다.

$$
P(0,2)\times 0.00239=0.94260\times 0.00239\approx 0.00225
$$

원금 1 에 대해 약 0.00225 다.

$L\_2$ 도 같은 방법으로 만기 3 년 할인채 단위에서 표류가 없다. 두 캡렛은 각자의 단위에서 따로 계산된다. 그런데 2 년 시점에 $L\_1$ 과 $L\_2$ 를 함께 보는 상품은 두 금리를 한 단위로 재야 한다.

만기 3 년 할인채 단위로 $L\_1$ 을 옮기면, 두 단위의 비 $P(t,2)/P(t,3)=1+L\_2$ 가 $L\_1$ 과 함께 흔들리므로 $L\_1$ 에 표류가 생긴다. 두 금리가 같은 잡음을 받으면 $L\_1$ 의 상대 표류는 연 $-0.2\times 0.2\times 0.03/1.03\approx -0.00117$ 이고, 1 년 뒤 $L\_1$ 의 기댓값은 3% 가 아니라 약 2.9965% 다. 이 표류를 빼고 두 금리를 함께 흔들면 각 캡렛의 가격이 Black 공식과 맞지 않는다.

# 정의

## 선도금리

시점 $T\_0\lt T\_1\lt\cdots\lt T\_n$ 과 기간 $\delta\_i=T\_{i+1}-T\_i$ 를 둔다. 기간 $\lbrack T\_i,T\_{i+1}\rbrack$ 의 선도금리는 다음과 같다.

$$
L_i(t)=\frac{1}{\delta_i}\Bigl(\frac{P(t,T_i)}{P(t,T_{i+1})}-1\Bigr),\qquad t\le T_i
$$

직관 절의 예는 $T\_1=1$, $T\_2=2$, $T\_3=3$, $\delta\_1=\delta\_2=1$, $L\_1(0)=L\_2(0)=0.03$ 이다.

## 선도 측도

만기 $T\_k$ 의 할인채를 기준 자산(numeraire)으로 삼아, 거래되는 모든 자산의 가격을 $P(t,T\_k)$ 로 나눈 값이 [Martingale](martingales.md) 이 되는 측도를 $T\_k$ 선도 측도라 하고 $Q^k$ 로 쓴다. 직관 절에서 $L\_1$ 이 표류 없이 움직인 단위는 $Q^2$, $L\_2$ 의 단위는 $Q^3$ 이다.

## LIBOR 시장 모형

각 $i=0,\dots,n-1$ 에 대해 선도금리가 다음을 따르는 모형을 LIBOR 시장 모형이라 한다.[^1][^2]

$$
dL_i(t)=\sigma_i(t)L_i(t)\thinspace dW_i^{i+1}(t)
$$

$W\_i^{i+1}$ 은 $Q^{i+1}$ 아래의 [Brown 운동](brownian-motion.md)이고, 두 잡음의 상관은 $dW\_i\thinspace dW\_j=\rho\_{ij}\thinspace dt$ 다. 직관 절의 예는 $\sigma\_1=\sigma\_2=0.2$, $\rho\_{12}=1$ 이다. 각 $L\_i$ 는 자기 측도 아래에서 [기하 Brown 운동](geometric-brownian-motion.md)이다.

# 성질

## 캡렛의 Black 공식

기간 $\lbrack T\_i,T\_{i+1}\rbrack$ 의 캡렛은 $T\_{i+1}$ 에 $\delta\_i(L\_i(T\_i)-K)^+$ 를 지급한다. 그 가격은 다음과 같다.

$$
\mathrm{Cpl}\_i=\delta_iP(0,T_{i+1})\bigl(L_i(0)\Phi(d_1)-K\Phi(d_2)\bigr)
$$

$\Phi$ 는 표준 [정규분포](normal-distribution.md)의 분포함수이고, $d\_1$, $d\_2$ 는 다음과 같다.

$$
d_1=\frac{\log(L_i(0)/K)+v_i^2/2}{v_i},\qquad d_2=d_1-v_i,\qquad v_i^2=\int_0^{T_i}\sigma_i(t)^2\thinspace dt
$$

증명의 요지. 선도금리의 정의에서 다음이 나온다.

$$
\delta_iL_i(t)P(t,T_{i+1})=P(t,T_i)-P(t,T_{i+1})
$$

우변은 거래되는 자산의 가격이므로 $L\_i$ 는 $Q^{i+1}$ 아래의 Martingale 이다. 캡렛 가격은 $P(0,T\_{i+1})$ 에 $Q^{i+1}$ 아래의 보수 기댓값을 곱한 것이고, $L\_i(T\_i)$ 가 로그정규이므로 그 기댓값이 Black 공식의 괄호다. 따라서 캡렛의 Black [내재 변동성](implied-volatility.md)은 $\sqrt{v\_i^2/T\_i}$ 이고, 시장 호가에서 $\sigma\_i$ 를 바로 읽을 수 있다.

## 측도 변환과 표류

마지막 할인채를 기준 자산으로 삼는 $Q^n$ 아래에서 선도금리는 다음을 따른다.[^2]

$$
dL_i=-\sigma_iL_i\sum_{j=i+1}^{n-1}\frac{\delta_j\rho_{ij}\sigma_jL_j}{1+\delta_jL_j}\thinspace dt+\sigma_iL_i\thinspace dW_i^n
$$

증명의 요지. $Q^j$ 와 $Q^{j+1}$ 의 밀도 과정은 $P(t,T\_j)/P(t,T\_{j+1})=1+\delta\_jL\_j$ 에 비례한다. 이 밀도가 $\delta\_j\sigma\_jL\_j\thinspace dW\_j$ 만큼 흔들리므로, [Girsanov 정리](girsanov.md)로 $W\_i$ 의 표류가 $\rho\_{ij}\delta\_j\sigma\_jL\_j/(1+\delta\_jL\_j)$ 만큼 바뀐다. $Q^{i+1}$ 에서 $Q^n$ 까지 한 단계씩 옮기며 이것을 더하면 위 식이 나온다. 직관 절의 예는 $i=1$, $n=3$ 이고 합의 항은 $j=2$ 하나다.

매 기간이 끝날 때마다 다음 할인채로 갈아타는 계좌를 기준 자산으로 삼는 현물 LIBOR 측도(spot LIBOR measure)에서는 표류의 부호가 양이고, 합이 진행 중인 기간부터 $i$ 까지다.[^2] 어느 측도에서든 표류가 다른 금리 $L\_j$ 에 의존하므로 $L\_i$ 는 로그정규가 아니고, 여러 금리의 결합분포는 닫힌 꼴로 나오지 않는다.

## 스왑 금리와 스왑션

기간 $\lbrack T\_a,T\_b\rbrack$ 의 스왑 금리는 선도금리의 가중평균이다.

$$
S_{a,b}(t)=\frac{P(t,T_a)-P(t,T_b)}{A(t)}=\sum_{i=a}^{b-1}w_i(t)L_i(t),\qquad w_i(t)=\frac{\delta_iP(t,T_{i+1})}{A(t)}
$$

$A(t)=\sum\_{i=a}^{b-1}\delta\_iP(t,T\_{i+1})$ 는 이표 지급일의 할인채를 묶은 연금(annuity)이다. 스왑 금리는 연금을 기준 자산으로 삼는 측도에서 Martingale 이지만, 무작위 가중치를 곱한 로그정규 변수의 합이므로 로그정규가 아니다. 그래서 이 모형에서 스왑션의 Black 공식은 정확하지 않다. 스왑 금리를 로그정규로 둔 스왑 시장 모형(swap market model)은 이 모형과 함께 성립할 수 없다.[^2]

가중치와 선도금리를 오늘 값으로 고정하면 스왑션의 Black 변동성이 다음으로 근사된다. 이것을 Rebonato 근사식(Rebonato's formula)이라 한다.[^3]

$$
\bigl(\sigma_{a,b}^{\mathrm{Black}}\bigr)^2T_a\approx\frac{1}{S_{a,b}(0)^2}\sum_{i,j=a}^{b-1}w_iw_jL_iL_j\rho_{ij}\int_0^{T_a}\sigma_i(t)\sigma_j(t)\thinspace dt
$$

## Heath–Jarrow–Morton 체계와의 관계

이 모형은 [Heath–Jarrow–Morton 체계](heath-jarrow-morton.md)에서 순간 선도금리의 흔들림 $\sigma(t,T)$ 를 기간 금리 $L\_i$ 가 로그정규가 되도록 고른 경우다. 순간 선도금리 자체를 로그정규로 두면, 곧 $\sigma(t,T)$ 를 $f(t,T)$ 에 비례시키면 무차익 표류가 $f$ 의 제곱으로 자라 해가 유한 시간에 폭발한다. 순간 금리 대신 기간 금리를 로그정규로 둔 것이 이 모형의 출발점이다.[^1]

# 활용

- 보정. 캡렛의 내재 변동성에서 $\sigma\_i$ 를 읽고, 상관 $\rho\_{ij}$ 는 Rebonato 근사식으로 스왑션 가격에 맞춘다.
- [Bermuda 스왑션](bermudan-swaptions.md). 여러 시점에 행사할 수 있는 스왑션은 닫힌 꼴이 없으므로, 선도금리를 한 측도에서 함께 모의하고 행사 여부를 회귀로 정하는 [Longstaff–Schwartz 방법](longstaff-schwartz.md)으로 가격을 낸다.
- 변동성 미소. 로그정규 대신 이동 로그정규나 확률적 변동성을 넣어 행사가에 따라 기우는 내재 변동성을 맞춘다. 각 선도금리에 [SABR 모형](sabr-model.md)(stochastic alpha beta rho)을 둔 판본이 그 예다.
- 후행 금리. LIBOR 공시가 끝난 뒤에는 하룻밤 금리를 기간 동안 복리로 쌓은 후행 금리를 선도금리 자리에 두고 같은 측도 변환을 쓴다.

[^1]: Alan Brace, Dariusz Gatarek, and Marek Musiela, "The market model of interest rate dynamics", *Mathematical Finance* 7 (1997), 127–155.
[^2]: Farshid Jamshidian, "LIBOR and swap market models and measures", *Finance and Stochastics* 1 (1997), 293–330.
[^3]: Riccardo Rebonato, *Interest-Rate Option Models*, 2nd ed., Wiley (1998).

# 연관 문서

## 선수지식

- [Heath–Jarrow–Morton 체계](heath-jarrow-morton.md)
- [Black 공식](black-formula.md)

## 더 알아보기

- [Bermuda 스왑션](bermudan-swaptions.md)

#probability #analysis
