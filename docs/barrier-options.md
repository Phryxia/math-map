# 장벽 옵션

# 개요

**장벽 옵션(barrier option)** 은 만기 전에 주가가 정해진 값, 곧 장벽에 한 번이라도 닿았는지에 따라 보수가 생기거나 없어지는 옵션이다. 주가가 $100$ 인 주식의 행사가 $100$ 콜에 "만기 전에 주가가 $90$ 에 닿으면 무효" 라는 조건을 붙이면, 같은 만기 주가에서도 경로에 따라 받는 돈이 다르다. 가격을 내려면 만기 주가와 그때까지의 최저 주가를 함께 알아야 하고, [Brown 운동](brownian-motion.md)의 반사원리가 그 결합분포를 준다.

# 직관

이자가 없고 변동성이 20% 인 주식이 오늘 $100$ 이다. 1 년 만기, 행사가 $100$ 인 보통 콜은 [Black–Scholes 방정식](black-scholes-equation.md)의 공식으로 $7.966$ 이다. 같은 콜에 "주가가 $90$ 에 닿으면 무효" 라는 조건을 붙인다. 위험 중립 확률로 주가가 1 년 안에 $90$ 에 닿을 확률은 약 63% 다.

콜이 돈을 주는 경로 가운데 $90$ 에 닿았다가 $100$ 위로 돌아온 것만 빼면 된다. 이런 경로를 처음 $90$ 에 닿은 시각부터 로그 눈금에서 $90$ 을 축으로 뒤집으면, 만기 주가 $x$ 가 $90^2/x$ 로 바뀌어 $81$ 아래에서 끝나는 경로가 된다. 그래서 빼야 할 값은 주가 $81$ 에서 출발한 행사가 $100$ 콜의 가격 $1.348$ 에 표류를 고친 인자 $100/90$ 을 곱한 $1.498$ 이다.

장벽이 붙은 콜의 가격은 $7.966-1.498=6.468$ 이다. $90$ 에 닿은 경로는 대부분 $100$ 아래에서 끝나 보통 콜로도 받는 돈이 없으므로, 닿을 확률이 63% 인데도 가격은 19% 만 줄어든다.

# 정의

## 장벽 옵션

주가 $S\_t$, 장벽 $B$, 만기 $T$, 만기 보수 $h(S\_T)$ 를 둔다. 주가의 최저값과 최고값을 다음과 같이 쓴다.

$$
m_T=\min_{0\le t\le T}S_t,\qquad M_T=\max_{0\le t\le T}S_t
$$

$B\lt S\_0$ 일 때 만기에 $h(S\_T)\mathbf 1\lbrace m\_T\gt B\rbrace$ 를 주는 계약을 **하향 소멸(down-and-out)** 옵션, $h(S\_T)\mathbf 1\lbrace m\_T\le B\rbrace$ 를 주는 계약을 **하향 발효(down-and-in)** 옵션이라 한다. $B\gt S\_0$ 이고 $M\_T$ 로 같은 조건을 건 것이 **상향 소멸(up-and-out)**, **상향 발효(up-and-in)** 옵션이다. 직관 절의 콜은 $B=90$, $h(x)=(x-100)^+$ 인 하향 소멸 콜이다.

# 성질

## 소멸과 발효의 합

같은 장벽과 보수의 소멸 옵션과 발효 옵션을 하나씩 가지면 어느 경로에서든 $h(S\_T)$ 를 받는다. 따라서 두 가격의 합은 장벽이 없는 옵션의 가격이다. 직관 절에서 하향 발효 콜의 가격은 $1.498$ 이고 두 가격의 합이 $7.966$ 이다.

## 하향 소멸 콜의 가격

주가가 위험 중립 측도 아래에서 [기하 Brown 운동](geometric-brownian-motion.md) $dS\_t=rS\_t\thinspace dt+\sigma S\_t\thinspace dW\_t$ 를 따르고 $K\ge B$ 이면 하향 소멸 콜의 가격은 다음과 같다.[^1]

$$
C_{\mathrm{do}}(S)=C(S,K)-\Bigl(\frac{B}{S}\Bigr)^{2\nu/\sigma^2}C\Bigl(\frac{B^2}{S},K\Bigr),\qquad\nu=r-\frac{\sigma^2}{2}
$$

$C(S,K)$ 는 Black–Scholes 공식의 콜 가격이다. 직관 절은 $r=0$ 이어서 $2\nu/\sigma^2=-1$ 이고 인자가 $S/B=100/90$ 이다.

증명의 요지. $\log(S\_t/S\_0)$ 는 표류 $\nu$ 인 Brown 운동이다. [Girsanov 정리](girsanov.md)로 표류를 없앤 측도로 옮기면, 반사원리에 따라 최저값이 $\log(B/S\_0)$ 이하이고 끝값이 $y$ 인 경로의 밀도가 끝값이 $2\log(B/S\_0)-y$ 인 경로의 밀도와 같다. 이 대칭을 보수의 기댓값에 넣고 측도를 되돌릴 때 생기는 밀도의 비가 $(B/S)^{2\nu/\sigma^2}$ 이다.

## 편미분방정식

하향 소멸 옵션의 가격 $V(t,S)$ 는 $S\gt B$ 에서 Black–Scholes 방정식을 만족하고 장벽에서 $V(t,B)=0$ 이다. 위의 가격 공식은 이 경계 조건을 맞추려고 장벽 너머 $B^2/S$ 에 반대 부호의 보수를 둔 해를 더한 것이다. 장벽이 시각에 따라 바뀌거나 변동성이 상수가 아니면 이 경계값 문제를 수치로 푼다.

## 이산 감시의 보정

실제 계약은 장벽을 매일 종가처럼 간격 $\Delta t$ 마다 확인한다. 연속 감시 공식에서 장벽을 주가에서 먼 쪽으로 $e^{\beta\sigma\sqrt{\Delta t}}$ 배 옮기면 이산 감시 가격의 근사가 된다.[^2] 상수는 $\beta=-\zeta(1/2)/\sqrt{2\pi}\approx 0.5826$ 이고 $\zeta$ 는 [Riemann zeta 함수](riemann-zeta.md)다. 하향 장벽이면 $B$ 를 $Be^{-\beta\sigma\sqrt{\Delta t}}$ 로 바꾼다.

## 장벽 근처의 델타와 감마

상향 소멸 콜의 장벽이 행사가보다 위에 있으면, 장벽 바로 아래에서 보수가 크다가 장벽에서 $0$ 이 된다. 만기가 가까울 때 장벽 근처의 델타와 감마가 커져 복제가 어렵다.

# 활용

- 싼 헤지. 주가가 크게 떨어지는 경로를 보호할 필요가 없는 매수자는 하향 소멸 콜로 보통 콜보다 싸게 같은 위쪽 보수를 산다.
- 모형 비교. 유럽형 옵션 가격을 모두 맞춘 [국소 변동성 모형](local-volatility.md)과 [확률적 국소 변동성 모형](stochastic-local-volatility.md)이 장벽 옵션에는 다른 가격을 낸다. 장벽 옵션의 시장 가격이 그 차이를 정한다.
- 점프가 있는 모형. 주가가 장벽을 뛰어넘을 수 있으면 반사원리가 쓰이지 않는다. [Kou 모형](kou-model.md)은 넘은 양이 지수분포여서 첫 통과 시각의 분포를 닫힌 꼴로 낸다.
- 격자 계산. [이항 옵션 가격 모형](binomial-options-pricing-model.md)의 격자에서 장벽을 넘은 자리의 가격을 $0$ 으로 둔다.

[^1]: Robert C. Merton, "Theory of rational option pricing", *Bell Journal of Economics and Management Science* 4 (1973), 141–183.
[^2]: Mark Broadie, Paul Glasserman, and Steven Kou, "A continuity correction for discrete barrier options", *Mathematical Finance* 7 (1997), 325–349.

# 연관 문서

## 선수지식

- [Black–Scholes 방정식](black-scholes-equation.md)

## 더 알아보기

아직 연결한 문서가 없다.

#probability #analysis
