# 극값 탐색 제어

# 개요

**극값 탐색 제어(extremum seeking control)** 는 식을 모르는 성능 함수의 값만 잴 수 있을 때, 조절 변수를 작게 흔들어 그 흔들림에 성능이 어떻게 따라 변하는지로 기울기를 추정하고 최댓값으로 옮겨 가는 제어 방법이다. 풍력 발전기의 날개 각도마다 발전량이 다르지만 그 관계식은 바람과 날개 상태에 따라 바뀌어 미리 알 수 없다. 이 방법은 각도를 사인파로 조금씩 흔들고, 발전량에 같은 사인파를 곱해 평균한 값을 기울기로 써서 [경사하강법](gradient-descent.md)처럼 각도를 옮긴다.

# 직관

조절 변수 $\theta$ 에서 성능이 $J(\theta)=5-(\theta-2)^2$ 이지만 이 식은 모르고 $J$ 의 값만 잰다. 지금 $\hat\theta=0$ 이다.

$\theta$ 를 $\hat\theta$ 둘레에서 $\theta=\hat\theta+a\sin\omega t$ 로 흔든다. $s=\sin\omega t$ 로 쓰면 다음이 나온다.

$$
J=5-(\hat\theta-2)^2-2(\hat\theta-2)as-a^2s^2
$$

여기에 $s$ 를 곱해 한 주기 동안 평균한다. $s$ 와 $s^3$ 의 평균은 $0$ 이고 $s^2$ 의 평균은 $1/2$ 이므로 남는 것은 $-(\hat\theta-2)a$ 다. 이것은 기울기 $J'(\hat\theta)=-2(\hat\theta-2)$ 의 $a/2$ 배다. $a=0.1$, $\hat\theta=0$ 이면 $0.2$ 이고, 양수이므로 $\hat\theta$ 를 늘려야 한다.

이 평균에 이득(gain) $k=10$ 을 곱해 $\hat\theta$ 를 바꾸면 $\hat\theta'=ka(2-\hat\theta)=2-\hat\theta$ 이고, $\hat\theta=2(1-e^{-t})$ 로 최댓값의 위치 $2$ 에 다가간다. $J$ 의 식은 한 번도 쓰지 않았다.

# 정의

조절 변수 $\theta\in\mathbb R$ 를 받아 정상 상태에서 성능 $J(\theta)$ 를 내는 계가 있다. 진폭 $a\gt 0$, 진동수 $\omega$, 이득 $k\gt 0$ 에 대해 다음 되먹임을 **극값 탐색 제어** 라 한다.

$$
\theta=\hat\theta+a\sin\omega t,\qquad\hat\theta'=k\thinspace\sin(\omega t)\thinspace\bigl(J-\eta\bigr)
$$

$\eta$ 는 $J$ 를 저역 통과 필터(low-pass filter)에 넣은 값으로, $J$ 의 평균을 빼서 곱셈 뒤의 진동을 줄인다. 사인파 $a\sin\omega t$ 를 **떨림 신호(dither signal)** 라 하고, $J$ 에 같은 사인파를 곱하는 것을 **복조(demodulation)** 라 한다. 직관 절은 $\eta=0$, $a=0.1$, $k=10$ 이다.

# 성질

## 기울기 추정

$J$ 가 두 번 연속미분가능하면 한 주기 평균은 다음과 같다.

$$
\frac{\omega}{2\pi}\int_0^{2\pi/\omega}\sin(\omega t)\thinspace J(\hat\theta+a\sin\omega t)\thinspace dt=\frac a2J'(\hat\theta)+O(a^3)
$$

증명의 요지. $J$ 를 $\hat\theta$ 둘레에서 Taylor 전개하면 $\sin$ 의 홀수 거듭제곱만 평균이 남고, $a\sin^2$ 항이 $\frac a2J'$ 을 주며 다음 남는 항은 $a^3J'''$ 에 비례한다. $J$ 가 이차식이면 직관 절처럼 오차가 없다.

## 평균화와 수렴

$\hat\theta$ 의 변화가 떨림 한 주기보다 충분히 느리면, $\hat\theta$ 는 평균한 식 $\hat\theta'=\frac{ka}2J'(\hat\theta)$ 를 따라 움직인다. 이것은 이득 $ka/2$ 의 연속시간 경사 상승이다. 그래서 $J$ 가 $\theta^\ast$ 에서 극대이고 $J''(\theta^\ast)\lt 0$ 이면 $\hat\theta$ 는 $\theta^\ast$ 근처로 간다.

계에 동역학이 있으면 $J$ 는 $\theta$ 를 바꾼 뒤 시간이 지나야 나타난다. Krstić 와 Wang 은 계가 각 $\theta$ 에서 안정한 평형점을 갖고 그 평형점의 성능이 $\theta^\ast$ 에서 극대일 때, $a$ 와 $k$ 가 충분히 작고 떨림이 계의 응답보다 충분히 느리면 $\hat\theta$ 가 $\theta^\ast$ 의 작은 근방으로 수렴함을 증명했다[^1]. 근방의 크기는 $a$ 와 시간 척도의 비에 비례한다.

## 정확도와 속도

떨림 때문에 $\theta$ 는 최댓값에 멈추지 않고 진폭 $a$ 로 계속 흔들려, 성능이 평균 $\lvert J''(\theta^\ast)\rvert a^2/4$ 만큼 낮다. 직관 절에서 $J''=-2$ 이므로 손실은 $0.005$ 다. $a$ 를 줄이면 손실이 줄지만 기울기 추정이 $a$ 에 비례해 작아져 수렴이 느려진다.

## 다변수 극값 탐색

조절 변수가 $\theta\in\mathbb R^n$ 이면 성분마다 다른 진동수로 흔들고, 성분 $i$ 의 갱신에는 그 성분의 사인파를 곱한다[^2].

$$
\theta\_i=\hat\theta\_i+a\_i\sin\omega\_it,\qquad\hat\theta\_i'=k\thinspace\sin(\omega\_it)\thinspace\bigl(J-\eta\bigr)
$$

진동수가 서로 다르면 $\sin\omega\_it\thinspace\sin\omega\_jt$ 의 평균은 $i\ne j$ 에서 $0$, $i=j$ 에서 $1/2$ 이다. 그래서 $J$ 의 일차 항에서 성분 $i$ 의 갱신에 남는 것은 $\frac{a\_i}2\partial\_iJ(\hat\theta)$ 뿐이다.

$J$ 의 이차 항은 사인파 세 개의 곱을 만든다. 세 사인파의 곱은 한 진동수가 다른 두 진동수의 합이나 차일 때만 평균이 $0$ 이 아닐 수 있다. 그러므로 진동수를 다음과 같이 고른다.

$$
\omega\_i\ne\omega\_j,\qquad\omega\_i\ne\omega\_j+\omega\_k
$$

$j=k$ 인 경우도 포함한다. 이 조건 아래에서 평균한 갱신은 $\hat\theta\_i'=\frac{ka\_i}2\partial\_iJ(\hat\theta)$ 이고, $J$ 가 이차식이면 오차가 없다.

예를 들어 $J(\theta)=5-(\theta\_1-2)^2-(\theta\_2+1)^2$ 에 $a\_1=a\_2=0.1$, $k=10$, $\omega\_1=1$, $\omega\_2=3$ 을 쓴다. $3$ 은 $1$ 과 다르고 $1+1=2$ 와도 다르므로 조건이 성립한다. 평균한 갱신은 $\hat\theta\_1'=2-\hat\theta\_1$, $\hat\theta\_2'=-1-\hat\theta\_2$ 이고, $\hat\theta(0)=(0,0)$ 에서 다음 해가 나온다.

$$
\hat\theta(t)=\bigl(2(1-e^{-t}),\thinspace -(1-e^{-t})\bigr)
$$

최댓값의 위치 $(2,-1)$ 로 간다. 진폭 $a\_i$ 가 성분마다 다르면 평균한 갱신은 기울기에 대각 행렬 $\mathrm{diag}(a\_i)/2$ 를 곱한 방향을 따른다.

# 활용

- 풍력과 태양광 발전. 날개 각도나 전력 변환기의 동작점을 바꾸며 최대 전력점을 따라간다.
- 연소와 공정. 공연비나 원료 비율처럼 효율의 최적값이 운전 조건에 따라 바뀌는 변수를 운전 중에 맞춘다.
- [Kiefer–Wolfowitz 절차](kiefer-wolfowitz.md)와의 관계. 두 방법 모두 함숫값만으로 기울기를 추정하는데, Kiefer–Wolfowitz 는 두 점의 차분을 쓰고 극값 탐색은 연속한 떨림과의 곱을 평균한다.

[^1]: M. Krstić, H.-H. Wang, "Stability of extremum seeking feedback for general nonlinear dynamic systems", *Automatica* 36 (2000), 595–601.
[^2]: K. B. Ariyur, M. Krstić, *Real-Time Optimization by Extremum-Seeking Control*, Wiley (2003).

# 연관 문서

## 선수지식

- [경사하강법](gradient-descent.md)

## 더 알아보기

아직 연결한 문서가 없다.

#optimization #analysis
