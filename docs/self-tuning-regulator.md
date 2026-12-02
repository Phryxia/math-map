# 자기 동조 조절기

# 개요

**자기 동조 조절기(self-tuning regulator, STR)** 는 장치의 모형 계수를 측정값으로 추정하고, 그 추정값을 참값으로 보고 정한 제어 법칙을 매 표본마다 다시 쓰는 이산시간 제어기다. 출력이 다음 식으로 움직이는 장치를 본다.

$$
y_{k+1}=0.5y_k+u_k+e_{k+1}
$$

계수 $0.5$ 를 모르고 $0$ 이라 보면 입력을 쓰지 않게 되고, 출력의 분산은 잡음 $e$ 의 분산의 $4/3$ 배가 된다. 자기 동조 조절기는 운전하면서 $0.5$ 를 추정하고 입력을 그 추정값으로 정해, 분산을 잡음의 분산까지 낮춘다.

# 직관

장치는 다음과 같다.

$$
y_{k+1}=ay_k+u_k+e_{k+1}
$$

$e_k$ 는 서로 독립이고 평균 $0$, 분산 $\sigma^2$ 인 잡음이다. 참값은 $a=0.5$ 다. 시각 $k$ 에 $y_k$ 를 보고 $u_k$ 를 정한다.

$a$ 를 알면 $u_k=-ay_k$ 로 $y_{k+1}=e_{k+1}$ 을 만든다. $e_{k+1}$ 은 시각 $k$ 에 알 수 없으므로 어떤 입력으로도 출력의 분산을 $\sigma^2$ 아래로 낮출 수 없다.

$a=0$ 이라 보고 $u_k=0$ 으로 두면 $y_{k+1}$ 은 $0.5y_k$ 에 잡음을 더한 값이다. 정상 상태의 분산 $v$ 는 $v=0.25v+\sigma^2$ 에서 $v=4\sigma^2/3$ 이다.

장치의 식에서 $y_{k+1}-u_k$ 는 $ay_k$ 에 잡음을 더한 값이므로, $a$ 는 $y_{k+1}-u_k$ 를 $y_k$ 에 회귀한 기울기로 추정된다. 시각 $k$ 의 추정값은 다음과 같다.

$$
\hat a_k=\frac{\sum_{i\lt k}y_i(y_{i+1}-u_i)}{\sum_{i\lt k}y_i^2}
$$

입력을 $u_k=-\hat a_ky_k$ 로 정한다. 추정값은 [재귀 최소제곱](recursive-least-squares.md)으로 표본마다 고친다. 잡음이 $y_k$ 를 계속 흔들어 분모가 커지므로 $\hat a_k$ 는 $0.5$ 로 가고, 출력의 분산은 $\sigma^2$ 으로 간다.

# 정의

## 최소 분산 제어

다음 장치에서 $b\ne 0$ 이라 하자.

$$
y_{k+1}=ay_k+bu_k+e_{k+1}
$$

출력의 분산 $\mathbb E\lbrack y_{k+1}^2\rbrack$ 을 가장 작게 하는 입력 $u_k=-(a/b)y_k$ 를 **최소 분산 제어(minimum variance control)** 라 한다. 직관 절은 $b=1$ 이고 최소 분산 제어는 $u_k=-0.5y_k$ 다.

## 확실성 등가 제어기

계수 $\theta=(a,b)$ 를 알 때의 제어 법칙 $u_k=k(y_k,\theta)$ 에 추정값 $\hat\theta_k$ 를 넣는 것을 [적응 제어](adaptive-control.md)와 같이 확실성 등가(certainty equivalence)라 한다. 매 표본마다 다음 두 단계를 하는 제어기가 **자기 동조 조절기** 다.

1. 회귀 벡터 $\varphi_k=(y_{k-1},u_{k-1})$ 와 관측 $y_k$ 로 재귀 최소제곱을 한 단계 돌려 $\hat\theta_k=(\hat a_k,\hat b_k)$ 를 얻는다.
2. $u_k=k(y_k,\hat\theta_k)$ 를 입력으로 낸다.

최소 분산 제어를 쓰면 $u_k=-(\hat a_k/\hat b_k)y_k$ 다.

## 간접 방식과 직접 방식

위처럼 장치 계수를 추정하고 제어기를 계산하는 것을 **간접 방식(indirect scheme)** 이라 한다. 닫힌 계에서 $y_{k+1}$ 이 $py_k$ 에 잡음을 더한 값이 되게 하려면 $u_k=((p-\hat a_k)/\hat b_k)y_k$ 로 두며, 이것을 극 배치(pole placement)라 한다. $p=0$ 이 최소 분산 제어다.

제어기 계수를 직접 추정하는 것을 **직접 방식(direct scheme)** 이라 한다. 직관 절에서 $b=1$ 이면 최소 분산 이득 $a$ 가 곧 회귀의 기울기이므로 두 방식이 같다.

# 성질

## 되먹임 아래의 식별 가능성

입력이 $u_k=-ky_k$ 로 정해진 이득을 따르면 $y_{k+1}$ 은 $(a-bk)y_k$ 에 잡음을 더한 값이다. 자료는 $a-bk$ 하나만 정하고, $\hat a-\hat bk=a-bk$ 를 만족하는 직선 위의 모든 $(\hat a,\hat b)$ 가 같은 잔차를 낸다. 회귀 벡터 $(y_k,u_k)=y_k(1,-k)$ 가 한 방향만 지나기 때문이다.

$a=0.5$, $b=1$, $k=0.2$ 이면 자료는 $\hat a-0.2\hat b=0.3$ 만 정한다. $(\hat a,\hat b)=(0.5,1)$ 과 $(0.3,0)$ 과 $(0.7,2)$ 가 모두 이 직선 위에 있다.

## 자기 동조 성질

추정값 $(\hat a_k,\hat b_k)$ 가 $(\hat a,\hat b)$ 로 수렴하고 $\hat b\ne 0$ 이면, 극한 제어기는 최소 분산 제어기다. $(\hat a,\hat b)$ 가 참값이 아니어도 그렇다.

극한에서 이득은 $k=\hat a/\hat b$ 이다. 최소제곱 추정은 자료가 정하는 조합을 맞추므로 $\hat a-\hat bk=a-bk$ 다. 왼쪽은 $0$ 이므로 $a-bk=0$, 곧 $k=a/b$ 다. 앞 소절의 예에서 $(0.7,2)$ 로 수렴하면 이득은 $0.35$ 이고, 이 이득 아래의 자료는 $\hat a-0.35\hat b=0.5-0.35=0.15$ 를 정하므로 $(0.7,2)$ 는 극한이 될 수 없다.

Åström 과 Wittenmark 는 잡음이 $e_{k+1}+ce_k$ 처럼 시각 사이에 상관이 있어 최소제곱 추정값이 치우치는 경우에도, 모형 차수가 맞고 추정값이 수렴하면 극한이 최소 분산 제어기임을 보였다[^1]. 수렴 자체는 Ljung 의 [상미분방정식](ordinary-differential-equations.md) 방법으로 다룬다[^2].

## 잠잠한 출력과 추정 폭주

출력이 오래 작게 머물면 회귀 벡터가 거의 $0$ 이라 새 정보가 들어오지 않는다. 망각 인자를 쓰는 재귀 최소제곱은 이때 공분산 행렬이 커져, 다음 외란 하나에 추정값이 크게 흔들리고 출력이 한 번씩 튀는 현상(bursting)이 생긴다[^3]. 공분산 행렬에 상한을 두거나, 정보가 들어온 방향만 잊는 망각으로 막는다.

# 활용

- 공정 제어. 1970 년대에 종이 기계와 광석 분쇄 공정에서, 잡음의 성질을 모르는 채 출력의 분산을 줄이는 데 쓰였다[^3].
- 자동 동조. 일부 산업용 [PID 제어](pid-control.md)(proportional–integral–derivative) 기기는 운전 초기에 모형을 추정해 이득을 정한 뒤 추정을 멈춘다. 위 두 단계를 한 번만 하는 것이다.
- [모형 기준 적응 제어](model-reference-adaptive-control.md)와의 비교. 모형 기준 적응 제어는 연속시간에서 Lyapunov 함수로 갱신 규칙을 정하고, 자기 동조 조절기는 이산시간에서 추정과 설계를 따로 한다.

[^1]: K. J. Åström, B. Wittenmark, "On self tuning regulators", *Automatica* 9 (1973), 185–199.
[^2]: L. Ljung, "Analysis of recursive stochastic algorithms", *IEEE Transactions on Automatic Control* 22 (1977), 551–575.
[^3]: K. J. Åström, B. Wittenmark, *Adaptive Control*, 2nd ed., Addison-Wesley, 1995.

# 연관 문서

## 선수지식

- [적응 제어](adaptive-control.md)
- [재귀 최소제곱](recursive-least-squares.md)

## 더 알아보기

- [쌍대 제어](dual-control.md)

#optimization #statistics
