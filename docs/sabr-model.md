# SABR 모형

# 개요

**SABR 모형(stochastic alpha beta rho model)** 은 선도가격과 그 변동성이 서로 상관된 채 함께 무작위로 움직인다고 두는 옵션 가격 모형이다. [국소 변동성 모형](local-volatility.md)은 오늘의 옵션 가격을 모두 맞추지만, 선도가격이 오르면 행사가별 [내재 변동성](implied-volatility.md) 곡선이 반대쪽으로 옮겨 가서 헤지 비율이 시장과 어긋난다. SABR 모형은 곡선이 선도가격을 따라 움직이게 하고, 행사가별 내재 변동성을 근사식 하나로 바로 계산해 시장 곡선에 모수 넷을 맞춘다.

# 직관

선도가격이 $100$ 인 자산의 1 년 만기 옵션을 생각한다. 처음 변동성은 연 $0.2$ 다. 변동성 자체도 연 $0.4$ 의 변동성으로 흔들리고, 가격이 오를 때 변동성이 내려가는 쪽으로 둘의 상관이 $-0.5$ 라 하자.

이 모형에서 경로를 많이 만들어 콜 가격을 구하고 내재 변동성으로 바꾸면 행사가 $80$, $100$, $120$ 에서 $0.225$, $0.200$, $0.185$ 다. 가격이 낮은 경로에서 변동성이 높으므로 낮은 행사가의 옵션이 비싸다.

선도가격이 $110$ 으로 오르면 같은 모형의 곡선은 행사가 $88$, $110$, $132$ 에서 $0.225$, $0.200$, $0.185$ 가 된다. 세 행사가는 앞의 행사가에 $1.1$ 을 곱한 것이므로, 곡선이 선도가격과 같은 비율로 오른쪽으로 옮겨 간다. 국소 변동성 모형에서는 같은 상황에서 곡선이 왼쪽으로 옮겨 간다.

# 정의

## 모형

선도가격 $F_t$ 와 변동성 $\alpha_t$ 가 다음을 따르는 모형을 SABR 모형이라 한다.[^1]

$$
\begin{aligned}
dF_t&=\alpha_tF_t^{\beta}\thinspace dW_t\cr
d\alpha_t&=\nu\alpha_t\thinspace dZ_t
\end{aligned}
$$

$W$ 와 $Z$ 는 상관이 $\rho$ 인 [Brown 운동](brownian-motion.md)이다. 모수는 처음 변동성 $\alpha=\alpha_0\gt 0$, $0\le\beta\le 1$, $-1\lt\rho\lt 1$, 변동성의 변동성 $\nu\ge 0$ 이다. 선도가격은 그 만기의 선도 측도 아래에서 [Martingale](martingales.md) 이므로 표류가 없다.

직관 절의 예는 $\beta=1$, $\alpha=0.2$, $\nu=0.4$, $\rho=-0.5$ 다. $\beta=1$ 이면 $F_t$ 는 변동성이 $\alpha_t$ 인 [기하 Brown 운동](geometric-brownian-motion.md)처럼 움직인다. $\beta=0$ 이면 가격의 변화 폭이 가격에 비례하지 않는 [Bachelier 모형](bachelier-model.md)에 변동성의 흔들림을 더한 꼴이 된다.

# 성질

## Hagan 의 근사식

만기 $T$, 행사가 $K$ 인 유럽형 옵션의 [Black 공식](black-formula.md) 내재 변동성 $\sigma_B(K)$ 는 $T$ 가 작을 때 세 인수의 곱으로 근사된다.[^1] $f=F_0$ 로 쓰고, 먼저 보조 양 $A$, $z$, $x(z)$ 를 둔다.

$$
\begin{aligned}
A&=1+\frac{(1-\beta)^2}{24}\log^2\frac{f}{K}+\frac{(1-\beta)^4}{1920}\log^4\frac{f}{K}\cr
z&=\frac{\nu}{\alpha}(fK)^{(1-\beta)/2}\log\frac{f}{K}\cr
x(z)&=\log\frac{\sqrt{1-2\rho z+z^2}+z-\rho}{1-\rho}
\end{aligned}
$$

만기에 비례하는 보정의 계수 $c$ 는 세 항의 합이다.

$$
\begin{aligned}
c&=c_1+c_2+c_3\cr
c_1&=\frac{(1-\beta)^2\alpha^2}{24(fK)^{1-\beta}}\cr
c_2&=\frac{\rho\beta\nu\alpha}{4(fK)^{(1-\beta)/2}}\cr
c_3&=\frac{(2-3\rho^2)\nu^2}{24}
\end{aligned}
$$

근사식은 다음과 같다.

$$
\sigma_B(K)\approx\frac{\alpha}{(fK)^{(1-\beta)/2}A}\cdot\frac{z}{x(z)}\cdot(1+cT)
$$

첫 인수는 가격 수준에 따라 변동성이 달라지는 $\beta$ 의 효과이고, 둘째 인수는 변동성의 흔들림 $\nu$ 와 상관 $\rho$ 가 만드는 휘어짐과 기울기다. 셋째 인수는 만기에 따른 보정이다.

$K=f$ 이면 $z=0$ 이다. $z$ 가 작으면 $\sqrt{1-2\rho z+z^2}\approx 1-\rho z$ 이므로 로그 안이 $(1-\rho)(1+z)/(1-\rho)=1+z$ 에 가깝고, $x(z)\approx z$ 다. 그래서 $z/x(z)\to 1$ 이다.

직관 절의 모수에서 이 식은 $0.2250$, $0.1997$, $0.1850$ 을 준다. 경로를 10 만 개 흉내 낸 Monte Carlo 값 $0.2253$, $0.2001$, $0.1851$ 과의 차이는 모두 $0.0005$ 안이다. 식은 특이 섭동 전개(singular perturbation expansion)로 얻은 것이므로, 만기가 길거나 행사가가 멀면 오차가 커진다.

## 모수의 역할

$K=f$ 에서 $A=1$, $z/x(z)=1$, $(fK)^{(1-\beta)/2}=f^{1-\beta}$ 이므로 식은 다음이 된다.

$$
\sigma_{\mathrm{ATM}}\approx\frac{\alpha}{f^{1-\beta}}(1+cT)
$$

- $\beta$ 는 행사가가 선도가격과 같은 옵션의 내재 변동성이 선도가격에 따라 어떻게 바뀌는지를 정한다. $\beta=1$ 이면 바뀌지 않고, $\beta=0$ 이면 $1/f$ 에 비례한다.
- $\rho$ 는 곡선의 기울기를 정한다. $\rho\lt 0$ 이면 낮은 행사가의 내재 변동성이 크다.
- $\nu$ 는 곡선의 휘어짐을 정한다. $\nu=0$ 이면 $z/x(z)$ 가 $1$ 이 되어 곡선이 $(fK)^{(1-\beta)/2}$ 항으로만 기운다.

$\beta$ 는 보통 시장 관행에 따라 고정하고 $\alpha$, $\rho$, $\nu$ 를 시장 곡선에 맞춘다.

## 곡선의 움직임

$\beta=1$ 이면 $(fK)^{(1-\beta)/2}$ 가 $1$ 이 되고 $A=1$, $c_1=0$ 이다. 남은 $z$ 와 $c$ 에는 $f$ 와 $K$ 가 $\log(f/K)$ 로만 들어가므로 $\sigma_B$ 는 $K/f$ 만의 함수다. 그래서 $f$ 가 바뀌면 곡선은 $K/f$ 가 같은 자리로 옮겨 가고, 직관 절에서 선도가격이 $100$ 에서 $110$ 으로 옮겨 갈 때 본 것이 이것이다. 국소 변동성 모형에서는 곡선이 선도가격과 반대 방향으로 옮겨 가는데, Hagan 등은 이 차이를 SABR 모형의 동기로 들었다.[^1]

## 근사식의 차익거래

근사식으로 얻은 가격을 행사가에 대해 두 번 미분하면 만기 가격의 밀도가 나온다. 만기가 길고 $f$ 가 작은 금리 시장의 모수에서는 낮은 행사가 쪽에서 이 밀도가 음수가 되어, 근사식 가격에 차익거래가 생긴다. 이것을 고치려고 근사식 대신 모형이 주는 밀도의 편미분방정식을 직접 푸는 방법이 쓰인다.[^2]

# 활용

- 금리 옵션. 스왑션과 캡의 시장에서 만기와 기초 스왑 기간마다 SABR 모수를 맞추고, 그 사이의 행사가에서 내재 변동성을 보간한다.
- 헤지 비율. 선도가격이 움직일 때 곡선이 따라 움직이므로, 델타에 곡선 이동의 효과가 들어간다. 국소 변동성 모형의 델타와 비교하는 데 쓰인다.
- 음수 금리. $F_t$ 대신 $F_t+s$ 를 모형에 넣은 이동 SABR 모형(shifted SABR model)은 선도금리가 $-s$ 까지 내려가는 시장에 쓴다.
- [Heston 모형](heston-model.md)과의 비교. Heston 모형은 분산이 평균으로 돌아가는 확산이고 특성함수로 가격을 정확히 계산한다. SABR 모형은 변동성이 평균 회귀 없이 로그정규로 움직이고, 정확한 가격 대신 근사식을 쓴다.

[^1]: Patrick S. Hagan, Deep Kumar, Andrew S. Lesniewski, and Diana E. Woodward, "Managing smile risk", *Wilmott Magazine*, September 2002, 84–108.
[^2]: Patrick S. Hagan, Deep Kumar, Andrew S. Lesniewski, and Diana E. Woodward, "Arbitrage-free SABR", *Wilmott Magazine*, January 2014, 60–75.

# 연관 문서

## 선수지식

- [국소 변동성 모형](local-volatility.md)
- [Heston 모형](heston-model.md)

## 더 알아보기

아직 연결한 문서가 없다.

#probability #analysis
