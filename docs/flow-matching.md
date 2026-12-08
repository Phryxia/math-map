# 흐름 정합

# 개요

**흐름 정합(flow matching)** 은 잡음 분포에서 데이터 분포로 가는 경로를 먼저 정하고 그 경로를 만드는 속도장을 회귀로 학습하는 생성모형 학습법이다. Gauss 잡음의 한 점을 그림 한 장으로 바꾸는 생성모형에서, [확산모형](diffusion-models.md)은 잡음을 더하는 과정의 역을 배우므로 샘플 하나에 신경망 호출이 수백 번 든다. 흐름 정합은 잡음 점에서 데이터 점까지 가는 경로를 정해 두고 그 경로를 따르는 속도를 제곱오차로 학습해, 적은 단계로 샘플을 만든다.

# 직관

$p_0$ 를 표준정규, $p_1$ 을 데이터 분포로 두고 둘을 잇는 확률경로 $(p_t)$ 를 만드는 속도장 $v_t$ 를 찾으려 한다. 둘의 관계는 연속방정식(continuity equation)이다.

$$
\partial_tp_t+\nabla\cdot(p_tv_t)=0
$$

목표 속도장 $u_t(x)$ 는 데이터 분포 전체에 대한 기댓값이라 이 식만으로는 계산되지 않는다. 데이터 점 $x_1$ 과 잡음 $x_0$ 을 조건으로 걸고 그 사이를 직선으로 잡으면

$$
x_t=(1-t)x_0+tx_1,\qquad x_0\sim p_0
$$

이고 조건부 속도가 $u_t(x\mid x_0,x_1)=x_1-x_0$ 으로 상수다. 1 차원에서 잡음 $x_0=-1$ 과 데이터 점 $x_1=3$ 을 짝지으면 $t=1/2$ 에서 위치는 $x_t=1$, 속도는 $4$ 다. 계산할 수 없던 목표가 두 점의 차이가 된다. 주변 속도장은 그 기댓값 $u_t(x)=\mathbb E\lbrack x_1-x_0\mid x_t=x\rbrack$ 이고, 조건부 목표에 대한 제곱오차와 주변 목표에 대한 제곱오차가 $\theta$ 에 대해 같은 기울기를 준다.

# 정의

## 확률경로와 속도장

$p_0$ 를 사전분포, $p_1$ 을 데이터 분포라 한다. **확률경로(probability path)** 는 $p_0$ 에서 $p_1$ 로 가는 분포의 족 $(p_t)\_{t\in\lbrack 0,1\rbrack}$ 이다. 속도장(velocity field) $u_t$ 가 확률경로를 **생성한다(generate)** 는 것은 [상미분방정식](ordinary-differential-equations.md)

$$
\frac{dx}{dt}=u_t(x),\qquad x(0)\sim p_0
$$

의 해가 모든 $t$ 에서 $x(t)\sim p_t$ 를 만족한다는 것이다. 이때 $(p_t,u_t)$ 는 연속방정식을 만족하고, 특히 $x(1)\sim p_1$ 이다.

## 흐름 정합과 조건부 흐름 정합

흐름 정합의 손실은 신경망 속도장 $v_\theta$ 와 목표 속도장 $u_t$ 의 제곱오차다.

$$
\mathcal L_{\mathrm{FM}}(\theta)=\mathbb E_{t\sim U[0,1],\thinspace x\sim p_t}\big\Vert v_\theta(x,t)-u_t(x)\big\Vert^2
$$

는 $u_t$ 를 모르므로 계산할 수 없다. 결합 $\pi(x_0,x_1)$ 과 조건부 경로를 고른 다음 목적함수가 **조건부 흐름 정합(conditional flow matching, CFM)** 의 손실이다.

$$
\mathcal L_{\mathrm{CFM}}(\theta)=\mathbb E_{t,\thinspace(x_0,x_1)\sim\pi,\thinspace x_t}\big\Vert v_\theta(x_t,t)-u_t(x_t\mid x_0,x_1)\big\Vert^2
$$

직관 절의 짝 $(-1,3)$ 과 $t=1/2$ 에서 이 손실의 항은 $\bigl(v_\theta(1,1/2)-4\bigr)^2$ 이다.

## 스케줄과 결합

일반적인 Gauss 경로는 두 함수 $\alpha_t,\sigma_t$ 로 쓴다.

$$
x_t=\alpha_tx_1+\sigma_tx_0,\qquad u_t(x_t\mid x_0,x_1)=\alpha_t'x_1+\sigma_t'x_0
$$

$(\alpha_t,\sigma_t)=(t,1-t)$ 가 직선 보간이고 $(\sin\frac{\pi t}2,\cos\frac{\pi t}2)$ 가 확산모형의 분산보존 스케줄이다. 경계조건은 $\alpha_0=\sigma_1=0$ 과 $\alpha_1=\sigma_0=1$ 이다.

결합 $\pi$ 는 보통 독립곱 $p_0\otimes p_1$ 이다. 미니배치 안에서 비용행렬 $C_{ij}=\Vert x_0^{(i)}-x_1^{(j)}\Vert^2$ 에 대한 [최적 수송](optimal-transport.md)을 풀어 짝지을 수도 있다. 배치가 작으면 Hungarian 알고리즘(Hungarian algorithm), 크면 [Sinkhorn 알고리즘](sinkhorn.md)을 쓴다.

# 성질

## 조건부 손실의 기울기

$\mathcal L\_{\mathrm{FM}}$ 과 $\mathcal L\_{\mathrm{CFM}}$ 은 $\theta$ 에 무관한 상수만큼 다르므로 기울기가 같다. 주변 속도장이 조건부 속도의 [조건부 기댓값](conditional-expectation.md) $u_t(x)=\mathbb E\lbrack u_t(x_t\mid x_0,x_1)\mid x_t=x\rbrack$ 이므로, 제곱을 전개하면 $v_\theta$ 가 들어간 항이 두 손실에서 같다.

## 확산모형과의 관계

확산모형의 확률흐름 상미분방정식은 특정 $(\alpha_t,\sigma_t)$ 에 대한 흐름 정합과 같다. 점수 $\nabla\log p_t$ 와 속도장은 서로 선형변환으로 옮겨진다.

$$
u_t(x)=\frac{\alpha_t'}{\alpha_t}x+\Big(\sigma_t\sigma_t'-\frac{\alpha_t'}{\alpha_t}\sigma_t^2\Big)\nabla\log p_t(x)
$$

흐름 정합은 확산모형과 같은 대상을 스케줄과 결합을 자유롭게 고를 수 있는 형태로 쓴 것이다. 사전분포가 Gauss 분포일 필요가 없고, 스케줄 설계가 [확률미분방정식](stochastic-differential-equations.md)의 제약에서 풀리며, 결합을 바꿔 궤적을 펼 수 있다.

## 결정론적 샘플링

상미분방정식이라 샘플링이 결정론적이고 가역이다.

- 같은 초기 잡음이 항상 같은 샘플을 주므로 잠재공간 보간과 편집이 가능하다.
- 역방향으로 적분해 데이터를 잠재변수로 보낼 수 있다.
- 연속 정규화 흐름의 순간 변수변환 공식으로 로그우도를 계산할 수 있다.

$$
\log p_1(x_1)=\log p_0(x_0)-\int_0^1\nabla\cdot v_\theta\big(x(t),t\big)\thinspace dt
$$

발산의 [대각합](eigenvalues.md) 추정에는 [Hutchinson 대각합 추정량](hutchinson-trace-estimator.md)을 쓴다.

## 궤적의 곡률

적분하는 것은 조건부 속도가 아니라 그 기댓값인 주변 속도장이므로, 조건부 경로가 직선이어도 궤적은 직선이 아니다. $x_0$ 와 $x_1$ 을 독립으로 뽑으면 조건부 직선들이 서로 교차하고 교차점에서 주변 속도가 평균으로 뭉개져 궤적이 휘므로, Euler 적분에 많은 단계가 든다.

배치 안에서 잡음과 데이터를 최적 수송으로 짝지으면 직선들이 덜 교차하고 궤적이 펴진다. 1 차원에서 분위수끼리 짝지으면 궤적이 직선이 되어 Euler 한 걸음으로 샘플링이 끝난다.

## 직선화

학습한 흐름으로 $(x_0,x_1)$ 쌍을 생성해 그 쌍을 결합으로 삼아 다시 학습하는 절차를 되풀이하면 궤적이 펴진다. 이 반복이 **rectified flow** 이고, 한두 번의 반복으로 몇 단계 샘플링이 가능한 모형이 나온다. 각 반복은 결합을 최적 수송 쪽으로 미는 사영이다.

직선화가 개선하는 것은 결합이지 조건부 경로의 모양이 아니다.

# 활용

## 스케줄과 결합의 비교

$p_0=N(0,1)$ 에서 $p_1=\frac12N(-2,0.3^2)+\frac12N(2,0.3^2)$ 로 가는 1 차원 문제에서는 가우시안 혼합이라 주변 속도장이 닫힌 형태다. 신경망 없이 이상적인 목표 속도장을 직접 적분할 수 있다.

어느 스케줄이든 단계를 두 배로 늘리면 오차가 절반이 되고, 이것이 Euler 법의 1 차 수렴이다. 직선 조건부 경로가 삼각 스케줄보다 오차가 큰 경우도 있다. 조건부 경로가 직선이어도 적분하는 것은 주변 속도장이므로 궤적의 [곡률](curvature.md)은 별개다.

최적 수송 결합에서는 궤적이 직선이라 Euler 한 걸음이 기계 정밀도까지 정확하다. 단계 수를 줄이는 것은 스케줄이 아니라 결합이고, rectified flow 의 반복과 고차원에서의 미니배치 최적 수송이 이 결합을 개선한다.

## 실무에서의 위치

이미지와 영상 생성모형이 이 틀을 쓴다. 손실이 단순하고 스케줄을 바꾸기 쉬우며 조건부 생성과 안내 기법이 그대로 이식된다. 몇 단계 샘플링이 필요하면 직선화나 증류를 덧붙인다.

사전분포가 가우시안일 필요가 없으므로 저해상도에서 고해상도로, 흐린 이미지에서 선명한 이미지로 가는 경로를 직접 세운다. 초해상도와 복원 문제가 이 형태다.

# 연관 문서

## 선수지식

- [확산모형](diffusion-models.md)
- [최적 수송](optimal-transport.md)

## 더 알아보기

아직 연결한 문서가 없다.

#machine_learning #probability #optimization
