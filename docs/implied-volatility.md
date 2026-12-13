# 내재 변동성

# 개요

**내재 변동성(implied volatility)** 은 옵션의 시장 가격을 [Black–Scholes 방정식](black-scholes-equation.md)의 가격 공식에 넣었을 때 그 가격이 나오게 하는 변동성 값이다. 주가가 $100$ 이고 이자가 없을 때 1 년 만기, 행사가 $100$ 인 콜이 $7.97$ 에 거래되면, 공식에서 이 가격을 내는 변동성은 $0.2$ 다. 행사가와 만기가 다른 옵션은 가격만으로는 비싼지 싼지 비교할 수 없지만, 모두 내재 변동성으로 바꾸면 한 눈금에서 비교된다.

# 직관

같은 주식의 1 년 만기 옵션 셋이 다음 가격에 거래된다고 하자. 주가는 $100$ 이고 이자는 없다.

| 옵션 | 행사가 | 시장 가격 | 내재 변동성 |
| --- | --- | --- | --- |
| 풋 | 80 | 2.27 | 0.25 |
| 콜 | 100 | 7.97 | 0.20 |
| 콜 | 120 | 1.35 | 0.17 |

변동성이 $0.2$ 로 일정한 세계라면 행사가 $80$ 의 풋은 $1.19$, 행사가 $120$ 의 콜은 $2.15$ 여야 한다. 시장에서는 풋이 그보다 비싸고 콜이 그보다 싸다.

가격 공식에서 각 시장 가격을 내는 변동성을 찾으면 넷째 열이 나온다. 행사가가 낮을수록 큰 값이 나온다. 시장이 주가가 크게 떨어질 가능성을 정규분포보다 크게 본다는 것이 이 기울기로 드러난다.

행사가 $100$ 의 콜에서 변동성을 찾는 일은 손으로도 된다. 행사가가 주가와 같으면 가격이 변동성에 거의 비례해 $0.4\times 100\times\sigma$ 에 가깝다. $7.97/40\approx 0.199$ 이므로 내재 변동성은 $0.2$ 근처다.

# 정의

## 내재 변동성

주가 $S$, 행사가 $K$, 만기 $T$, 무위험 수익률 $r$ 을 고정하고, 변동성이 $\sigma$ 일 때 Black–Scholes 공식이 주는 콜 가격을 $C_{\mathrm{BS}}(\sigma)$ 라 한다. 시장 가격 $C$ 에 대해 다음을 만족하는 $\sigma$ 를 내재 변동성이라 하고 $\sigma_{\mathrm{imp}}(K,T)$ 로 쓴다.

$$
C_{\mathrm{BS}}(\sigma_{\mathrm{imp}})=C
$$

직관 절의 행사가 $100$ 콜은 $C_{\mathrm{BS}}(0.2)=7.97$ 이므로 $\sigma_{\mathrm{imp}}(100,1)=0.2$ 다.

## 변동성 곡면

행사가와 만기의 쌍마다 내재 변동성을 대응시킨 함수 $(K,T)\mapsto\sigma_{\mathrm{imp}}(K,T)$ 를 **변동성 곡면(volatility surface)** 이라 한다. 만기 하나를 고정한 단면은 **변동성 미소(volatility smile)** 라 한다. 직관 절의 표는 만기 1 년의 단면에서 세 점을 읽은 것이다.

만기가 다른 단면을 같은 좌표에 그리려고 두 양을 쓴다. 선도가격 $F=Se^{rT}$ 에 대한 로그 행사가 $k=\log(K/F)$ 와, 내재 분산에 만기를 곱한 $w=\sigma_{\mathrm{imp}}^2T$ 다. $w$ 를 **총 내재 분산(total implied variance)** 이라 한다. 직관 절의 행사가 $100$ 콜은 $k=0$, $w=0.04$ 다.

# 성질

## 존재와 유일성

시장 가격이 $(S-Ke^{-rT})^+\lt C\lt S$ 를 만족하면 내재 변동성이 하나 있다.

증명의 요지. $\sigma\to 0$ 이면 $C_{\mathrm{BS}}$ 가 $(S-Ke^{-rT})^+$ 로, $\sigma\to\infty$ 이면 $S$ 로 간다. $\sigma$ 에 대한 도함수가 다음과 같이 양수이므로 그 사이의 값마다 $\sigma$ 가 하나 정해진다.

$$
\frac{\partial C_{\mathrm{BS}}}{\partial\sigma}=S\varphi(d_+)\sqrt T\gt 0
$$

$\varphi$ 는 표준 [정규분포](normal-distribution.md)의 밀도이고 $d_+$ 는 Black–Scholes 공식의 것이다. 이 도함수를 **베가(vega)** 라 한다. 두 부등식은 차익 거래가 없으면 콜 가격이 만족하는 범위다.

## 풋과 콜의 내재 변동성

행사가와 만기가 같은 풋과 콜의 내재 변동성은 같다. 시장 가격이 콜과 풋의 관계 $C-P=S-Ke^{-rT}$ 를 만족하고 Black–Scholes 가격도 같은 관계를 만족하므로, 콜 가격을 맞추는 $\sigma$ 가 풋 가격도 맞춘다. 직관 절의 표에서 행사가 $80$ 은 풋 가격으로, $120$ 은 콜 가격으로 읽었지만 같은 곡선의 점이다.

## 등가격 근사

행사가가 선도가격과 같은 옵션을 등가격(at the money) 옵션이라 한다. $K=F$ 이고 $\sigma\sqrt T$ 가 작으면 콜 가격은 다음과 같이 근사된다.[^1]

$$
C\approx\frac{S\sigma\sqrt T}{\sqrt{2\pi}}\approx 0.4\thinspace S\sigma\sqrt T
$$

$Ke^{-rT}=S$ 이고 $d_\pm=\pm\sigma\sqrt T/2$ 이므로 가격은 $\Phi(d_+)-\Phi(d_-)$ 에 $S$ 를 곱한 것이다. 이 차를 $0$ 근처에서 일차로 전개한다.

$$
\begin{aligned}
\Phi(d_+)-\Phi(d_-)&\approx\varphi(0)\thinspace(d_+-d_-)\cr
&=\frac{\sigma\sqrt T}{\sqrt{2\pi}}
\end{aligned}
$$

직관 절의 손 계산이 이 식이다.

## 무차익 조건

모든 행사가와 만기의 콜 가격에 정적 차익 거래가 없으려면 변동성 곡면이 두 조건을 만족해야 한다.[^2]

- 만기 방향. $k$ 를 고정하면 총 내재 분산 $w(k,T)$ 가 $T$ 에 대해 감소하지 않는다.
- 행사가 방향. 콜 가격을 행사가로 두 번 미분한 값, 곧 만기 주가의 밀도가 음수가 되지 않는다. [국소 변동성 모형](local-volatility.md)의 Breeden–Litzenberger 공식이 이 밀도를 준다.

## 날개의 기울기

$k\to\infty$ 에서 총 내재 분산은 $k$ 에 대해 많아야 선형으로 자라고 기울기는 $2$ 이하다. 만기 주가 $S_T$ 의 몇 제곱까지 기댓값이 유한한지를 $p$ 로 두면 기울기가 $p$ 로 정해진다.[^3]

$$
\begin{aligned}
&p=\sup\lbrace q:E\lbrack S_T^{1+q}\rbrack\lt\infty\rbrace\cr
&\limsup_{k\to\infty}\frac{w(k)}{k}=2-4\bigl(\sqrt{p^2+p}-p\bigr)
\end{aligned}
$$

이것을 Lee 모멘트 공식(Lee's moment formula)이라 한다. 모든 모멘트가 유한하면 $p=\infty$ 이고 기울기는 $0$ 이다. [Merton 점프 확산 모형](merton-jump-diffusion.md)처럼 모든 모멘트가 유한한 모형은 날개가 선형보다 느리게 자란다.

# 활용

- 호가. 선물 옵션, 외환 옵션, 금리 옵션의 시장은 가격 대신 내재 변동성으로 호가한다. 금리 옵션은 [Black 공식](black-formula.md)의 내재 변동성이나 [Bachelier 모형](bachelier-model.md)의 정규 변동성을 쓴다.
- 모형의 보정. [Heston 모형](heston-model.md), 국소 변동성 모형, [SABR 모형](sabr-model.md)(stochastic alpha beta rho)은 시장의 변동성 곡면에 모수나 함수를 맞춘다.
- 곡면의 보간. 관측된 점 사이를 무차익 조건을 지키는 함수로 잇는다. 총 내재 분산을 $k$ 의 쌍곡선 꼴로 두는 [SVI 매개화](svi-parametrization.md)(stochastic volatility inspired)가 그 예다.
- 위험 관리. 보유한 옵션들의 가격 변화를 내재 변동성의 변화와 베가의 곱으로 어림한다.

[^1]: Menachem Brenner and Marti G. Subrahmanyam, "A simple formula to compute the implied standard deviation", *Financial Analysts Journal* 44 (1988), 80–83.
[^2]: Jim Gatheral, *The Volatility Surface: A Practitioner's Guide*, Wiley, 2006.
[^3]: Roger W. Lee, "The moment formula for implied volatility at extreme strikes", *Mathematical Finance* 14 (2004), 469–480.

# 연관 문서

## 선수지식

- [Black–Scholes 방정식](black-scholes-equation.md)

## 더 알아보기

- [SVI 매개화](svi-parametrization.md)
- [분산 스왑](variance-swaps.md)

#probability #statistics
