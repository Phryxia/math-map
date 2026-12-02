# 견고한 정확 미분기

# 개요

**견고한 정확 미분기(robust exact differentiator)** 는 측정한 신호의 도함수를 유한 시간 안에 정확히 내놓는 장치다. 위치 센서만 있는 수레에서 속도를 알고 싶으면 두 시각의 위치 차이를 시간 간격으로 나눈다. 간격이 크면 곡선이 휘는 만큼 틀리고, 간격이 작으면 측정 잡음이 간격으로 나뉘어 커진다.

이 미분기는 간격을 고르지 않는다. 추정한 위치와 잰 위치의 차이를 부호와 제곱근으로 고치는 [미끄럼 모드 관측기](sliding-mode-observer.md)를 신호 하나에 돌려, 잡음이 없으면 정확한 속도를, 잡음이 있으면 잡음 크기의 제곱근에 비례하는 오차의 속도를 내놓는다.

# 직관

신호 $f(t)=\sin t$ 를 재는데 측정값에 크기 $0.001$ 이하의 잡음이 섞인다. 목표는 시각마다 $f'(t)=\cos t$ 를 아는 것이다. 신호에 대해서는 $\lvert f''\rvert\le 1$ 이라는 것만 안다.

간격 $h$ 의 뒤쪽 차분으로 속도를 추정한다.

$$
\frac{f(t)-f(t-h)}{h}
$$

곡선이 휘는 만큼의 오차는 $h/2$ 이하다. 두 측정값의 잡음이 반대로 섞이면 분자가 $0.002$ 만큼 틀리고, 이것이 $h$ 로 나뉘어 $0.002/h$ 가 된다. $h=0.1$ 이면 오차 상한이 $0.05+0.02=0.07$ 이고, $h=0.01$ 이면 $0.005+0.2=0.205$ 다.

두 항의 합은 $h=0.063$ 에서 가장 작고 그 값은 $0.063$ 이다. 이 $h$ 는 잡음의 크기 $0.001$ 을 알아야 고를 수 있다. 잡음이 $0.1$ 배가 되면 가장 좋은 $h$ 와 가장 작은 오차가 둘 다 $\sqrt{0.1}$ 배가 된다.

간격을 고르지 않으려고 신호를 위치로 두고 관측기를 돌린다. $z\_0$ 은 위치의 추정값, $z\_1$ 은 속도의 추정값이다.

$$
\begin{aligned}
z\_0'&=-1.5\lvert z\_0-f\rvert^{1/2}\mathrm{sign}(z\_0-f)+z\_1\cr
z\_1'&=-1.1\thinspace\mathrm{sign}(z\_0-f)
\end{aligned}
$$

미끄럼 모드 관측기 문서의 초꼬임 관측기에서 입력을 $0$ 으로 두고 외란 자리에 $f''$ 을 놓은 식이다. 잡음이 없고 $z\_0(0)=z\_1(0)=0$ 에서 출발하면 시각 $2.33$ 무렵부터 $z\_0=\sin t$, $z\_1=\cos t$ 가 정확히 성립한다. 잡음이 섞이면 $z\_1$ 의 오차는 잡음 크기의 제곱근에 비례하고, 비례 상수는 잡음 크기를 몰라도 정해진다.

# 정의

## 1 차 미분기

측정 신호 $f$ 가 $\lvert f''(t)\rvert\le L$ 을 만족한다고 하자. 다음 계를 $f$ 의 **1 차 견고한 정확 미분기** 라 한다[^1].

$$
\begin{aligned}
z\_0'&=-\lambda\_1L^{1/2}\lvert z\_0-f\rvert^{1/2}\mathrm{sign}(z\_0-f)+z\_1\cr
z\_1'&=-\lambda\_0L\thinspace\mathrm{sign}(z\_0-f)
\end{aligned}
$$

$\lambda\_0$, $\lambda\_1$ 은 $L$ 과 무관한 양수다. $z\_0=f$ 에서 우변이 불연속이므로 해는 [Filippov 해](filippov-solutions.md)의 뜻으로 정한다. $z\_1$ 이 $f'$ 의 추정값이다. 직관 절은 $L=1$, $\lambda\_0=1.1$, $\lambda\_1=1.5$ 인 경우다.

## k 차 미분기

$f$ 의 $k$ 계 도함수까지 추정하려면 $\lvert f^{(k+1)}\rvert\le L$ 을 가정하고 다음 계를 쓴다. 이것을 **k 차 견고한 정확 미분기** 라 한다[^2].

$$
\begin{aligned}
z\_0'&=v\_0,\qquad v\_0=-\lambda\_kL^{1/(k+1)}\lvert z\_0-f\rvert^{k/(k+1)}\mathrm{sign}(z\_0-f)+z\_1\cr
z\_i'&=v\_i,\qquad v\_i=-\lambda\_{k-i}L^{1/(k+1-i)}\lvert z\_i-v\_{i-1}\rvert^{(k-i)/(k+1-i)}\mathrm{sign}(z\_i-v\_{i-1})+z\_{i+1}\cr
z\_k'&=-\lambda\_0L\thinspace\mathrm{sign}(z\_k-v\_{k-1})
\end{aligned}
$$

가운데 줄은 $i=1,\dots,k-1$ 에 대해 적는다. $z\_i$ 가 $f^{(i)}$ 의 추정값이다. $k=1$ 이면 가운데 줄이 없고 1 차 미분기가 된다.

# 성질

## 유한 시간 정확성

잡음이 없고 $\lvert f''\rvert\le L$ 이면, $\lambda\_0\gt 1$ 이고 $\lambda\_1$ 이 충분히 클 때 유한 시각 $T$ 가 존재해 $t\ge T$ 에서 다음이 성립한다[^1].

$$
z\_0(t)=f(t),\qquad z\_1(t)=f'(t)
$$

Levant 가 1998 년에 보인 충분조건은 $\alpha=\lambda\_0L$, $\lambda=\lambda\_1L^{1/2}$ 으로 적어 $\alpha\gt L$ 과 다음 부등식이다[^1].

$$
\lambda^2\ge 4L\frac{\alpha+L}{\alpha-L}
$$

증명의 요지. 오차 $\sigma\_0=z\_0-f$, $\sigma\_1=z\_1-f'$ 은 다음 미분 포함식(differential inclusion)을 만족한다.

$$
\begin{aligned}
\sigma\_0'&=-\lambda\_1L^{1/2}\lvert\sigma\_0\rvert^{1/2}\mathrm{sign}(\sigma\_0)+\sigma\_1\cr
\sigma\_1'&\in-\lambda\_0L\thinspace\mathrm{sign}(\sigma\_0)+\lbrack -L,L\rbrack
\end{aligned}
$$

이 포함식에는 $f$ 가 $L$ 을 통해서만 들어 있다. 궤적은 원점을 감아 돌고, 한 바퀴마다 $\sigma\_1$ 의 크기가 일정한 비율 $q\lt 1$ 이하로 줄며 한 바퀴의 시간은 $\sigma\_1$ 의 크기에 비례한다. 그래서 바퀴의 시간이 공비 $q$ 의 등비급수를 이루고 그 합이 유한하다.

## 동차성

$\kappa\gt 0$ 에 대해 $(t,\sigma\_0,\sigma\_1)$ 를 $(\kappa t,\kappa^2\sigma\_0,\kappa\sigma\_1)$ 로 바꾸면 위 포함식의 해는 해로 간다. 이런 성질을 동차성(homogeneity)이라 하고 $\sigma\_0$, $\sigma\_1$ 의 무게를 각각 $2$, $1$ 이라 한다. $k$ 차 미분기의 오차 $\sigma\_i=z\_i-f^{(i)}$ 는 무게 $k+1-i$ 로 같은 성질을 가진다[^2].

동차성에서 수렴 시간의 척도가 나온다. 처음 오차를 $(\kappa^2\sigma\_0,\kappa\sigma\_1)$ 로 키우면 수렴 시간이 $\kappa$ 배가 된다.

## 잡음 아래의 정확도

측정값이 $f+\eta$ 이고 $\lvert\eta\rvert\le\varepsilon$ 이면, 과도 시간이 지난 뒤 $k$ 차 미분기의 추정값이 다음을 만족한다[^2].

$$
\lvert z\_i-f^{(i)}\rvert\le\mu\_iL^{i/(k+1)}\varepsilon^{(k+1-i)/(k+1)},\qquad i=0,\dots,k
$$

상수 $\mu\_i$ 는 $\lambda\_0,\dots,\lambda\_k$ 로만 정해지고 $\varepsilon$ 과 $L$ 에 의존하지 않는다. $k=1$ 이면 속도의 오차가 $\mu\_1\sqrt{L\varepsilon}$ 이하다. 직관 절의 차분이 가장 좋은 간격에서 얻는 상한 $2\sqrt{L\varepsilon}$ 과 같은 차수를 $\varepsilon$ 을 모른 채 얻는다.

증명의 요지. 잡음이 있는 오차 포함식도 동차이고, $\varepsilon$ 을 $\kappa^{k+1}\varepsilon$ 으로 바꾸는 척도 변환이 오차 $\sigma\_i$ 를 $\kappa^{k+1-i}\sigma\_i$ 로 바꾼다. $\varepsilon=1$ 에서 오차가 유계라는 것을 보이면 나머지는 척도 변환으로 나온다.

## 정확도의 하한

$\lvert f^{(k+1)}\rvert\le L$ 과 잡음 상한 $\varepsilon$ 만 아는 미분기는 어떤 것이든 $i$ 계 도함수를 다음 양의 상수배보다 정확히 추정할 수 없다[^1][^2].

$$
L^{i/(k+1)}\varepsilon^{(k+1-i)/(k+1)}
$$

그래서 위 정확도의 차수는 개선되지 않는다.

증명의 요지. $\omega=(L/\varepsilon)^{1/(k+1)}$ 으로 두고 두 신호를 비교한다.

$$
f\_1(t)=0,\qquad f\_2(t)=\varepsilon\sin\omega t
$$

$f\_2$ 의 $(k+1)$ 계 도함수의 크기는 $\varepsilon\omega^{k+1}=L$ 이하다. $f\_2$ 를 잡음 $-f\_2$ 와 함께 재면 측정값이 $f\_1$ 과 같으므로 미분기는 두 신호를 가를 수 없다. 그런데 두 신호의 $i$ 계 도함수는 $\varepsilon\omega^i$ 만큼 벌어지는 시각이 있고, 이 값이 위의 양과 같다.

## 매개변수의 선택

Levant 는 $k\le 5$ 에서 다음 값을 권했다[^2].

| λ₀    | λ₁    | λ₂  | λ₃  | λ₄  | λ₅  |
| ----- | ----- | --- | --- | --- | --- |
| $1.1$ | $1.5$ | $2$ | $3$ | $5$ | $8$ |

$k$ 차 미분기는 이 표의 앞 $k+1$ 개를 쓴다. 1 차의 $(1.1,1.5)$ 는 1998 년의 충분조건을 만족하지 않는다. 그 조건은 $\alpha=1.1L$ 에서 $\lambda\ge 9.17\sqrt L$ 을 요구한다.

# 활용

- 출력 되먹임 제어. 위치만 재는 계에서 미분기로 속도와 가속도를 추정해 [미끄럼 모드 제어](sliding-mode-control.md)의 곡면이나 상태 되먹임에 넣는다. 수렴 시각 뒤로는 추정값이 정확하므로 분리 원리 없이 되먹임을 설계한다[^2].
- [고차 미끄럼 모드 제어](higher-order-sliding-mode-control.md). $r$ 차 미끄럼 모드 제어기는 미끄럼 변수 $s$ 와 그 도함수 $s',\dots,s^{(r-1)}$ 을 쓴다. $(r-1)$ 차 미분기가 이 값들을 $s$ 의 측정만으로 내놓는다[^2].
- 고장 검출. 측정 신호의 도함수를 모형이 예측한 값과 비교해 구동기나 센서의 고장을 찾는다. [미끄럼 모드 관측기](sliding-mode-observer.md)의 등가 출력 주입과 같은 목적에 쓴다.
- 수치 미분. 표본 간격 $\tau$ 로 이산화한 미분기는 잡음이 없을 때 $i$ 계 도함수를 $\tau^{k+1-i}$ 의 차수로 추정한다[^2].

[^1]: A. Levant, "Robust exact differentiation via sliding mode technique", *Automatica* 34 (1998), 379–384.
[^2]: A. Levant, "Higher-order sliding modes, differentiation and output-feedback control", *International Journal of Control* 76 (2003), 924–941.

# 연관 문서

## 선수지식

- [미끄럼 모드 관측기](sliding-mode-observer.md)

## 더 알아보기

아직 연결한 문서가 없다.

#optimization #analysis #signal_processing
