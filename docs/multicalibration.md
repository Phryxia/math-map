# 다중 보정

# 개요

**다중 보정(multicalibration)** 은 확률을 내놓는 예측기가 전체 집단에서만이 아니라 미리 정한 여러 하위 집단 각각에서도 보정되어 있는 것이다. 환자 전체를 놓고 보면 "재입원 확률 40%" 라고 말한 환자의 40% 가 실제로 재입원했지만, 한 병동에서는 20%, 다른 병동에서는 60% 였을 수 있다. 다중 보정은 집단과 예보값의 쌍마다 실제 비율이 예보값과 맞도록 요구하고, 어긋난 쌍을 찾아 그 쌍의 예보를 실제 비율로 고치는 일을 되풀이해 이런 예측기를 만든다.

# 직관

환자가 병동 A 와 병동 B 에 반씩 있다. 병동 A 환자의 실제 재입원 확률은 $0.2$, 병동 B 는 $0.6$ 이다. 예측기가 모든 환자에게 $0.4$ 를 말한다. $0.4$ 를 들은 환자 전체의 재입원 비율은 $(0.2+0.6)/2=0.4$ 이므로, 이 예측기는 [보정된 예보](calibrated-forecasting.md)의 뜻으로 보정되어 있다.

병동 A 만 따로 보면 $0.4$ 를 들은 환자 가운데 $0.2$ 만 재입원했다. 병동마다 따로 세면 보정이 깨진다. 병동이 나이대, 성별, 지역처럼 여럿 겹쳐 있으면, 전체에서 맞은 예보가 어느 집단에서 틀렸는지 하나씩 찾아야 한다.

틀린 곳을 찾으면 그곳의 예보를 실제 비율로 바꾼다. 병동 A 에서 $0.4$ 를 들은 환자의 예보를 $0.2$ 로 바꾸고, 병동 B 에서 $0.4$ 를 들은 환자의 예보를 $0.6$ 으로 바꾼다. 두 번 고친 뒤에는 병동 A, 병동 B, 전체의 어느 쪽에서 세어도 예보값과 실제 비율이 같다.

# 정의

## 예측기와 집단

환자의 특징 $x$ 가 집합 $\mathcal X$ 에 있고, 쌍 $(x,y)$ 가 분포 $\mathcal D$ 를 따른다. $y\in\lbrace 0,1\rbrace$ 는 결과다. **예측기(predictor)** 는 함수 $f:\mathcal X\to\lbrack 0,1\rbrack$ 이고, 값의 범위가 유한하다고 둔다. $\mathcal X$ 의 부분집합들의 모임 $\mathcal C$ 를 **집단 모임(collection of groups)** 이라 한다.

직관 절에서 $\mathcal X$ 는 환자들, $\mathcal C$ 는 병동 A 와 병동 B 와 전체의 세 집합이고, 처음 예측기는 상수 $0.4$ 다.

## 다중 보정

$\alpha\gt 0$ 이다. 모든 $S\in\mathcal C$ 와 $f$ 의 모든 값 $v$ 에서 다음이 성립하면 $f$ 가 $\mathcal C$ 에 대해 **α 다중 보정되었다(α-multicalibrated)** 고 한다.

$$
\Bigl\vert\thinspace\mathbb E\bigl\lbrack(y-v)\thinspace\mathbf 1\lbrace x\in S,\ f(x)=v\rbrace\bigr\rbrack\Bigr\vert\le\alpha
$$

왼쪽은 집단 $S$ 에서 예보 $v$ 를 들은 사람의 비율에, 그 사람들의 실제 결과 비율과 $v$ 의 차를 곱한 값이다. $\mathcal C$ 가 전체 집합 하나뿐이면 보통의 보정이다.

직관 절의 처음 예측기에서 $S$ 가 병동 A, $v=0.4$ 이면 왼쪽은 $0.5\times\vert 0.2-0.4\vert=0.1$ 이다. $\alpha\lt 0.1$ 이면 다중 보정되지 않았다.

# 성질

## 고치기 알고리즘

다음 절차로 $\alpha$ 다중 보정된 예측기를 만든다[^1].

1. 아무 예측기 $f$ 에서 시작한다.
2. 위 부등식을 어기는 $S\in\mathcal C$ 와 값 $v$ 를 찾는다. 없으면 멈춘다.
3. $S$ 에서 $f(x)=v$ 인 $x$ 들의 집합을 $S_v$ 라 하고, $S_v$ 위에서 $f$ 를 $\mathbb E\lbrack y\mid x\in S_v\rbrack$ 로 바꾸고 2 단계로 간다.

정리(Hébert-Johnson–Kim–Reingold–Rothblum)[^1]. 위 절차는 $1/\alpha^2$ 번 이하로 고친 뒤 멈춘다.

증명의 요지. 참 확률 $p(x)=\mathbb E\lbrack y\mid x\rbrack$ 와 $f$ 사이의 제곱 오차 $\Phi(f)=\mathbb E(f(x)-p(x))^2$ 를 본다. $S_v$ 의 비율을 $\mu$, $S_v$ 안의 실제 비율과 $v$ 의 차를 $\Delta$ 라 하면, 한 번 고칠 때 $\Phi$ 는 $\mu\Delta^2$ 만큼 준다. 부등식을 어겼으므로 $\mu\vert\Delta\vert\gt\alpha$ 이고 $\mu\le 1$ 이므로 $\mu\Delta^2\ge(\mu\Delta)^2\gt\alpha^2$ 이다. 처음 $\Phi$ 는 $1$ 이하이므로 고치는 횟수는 $1/\alpha^2$ 이하다.

직관 절에서 처음 $\Phi$ 는 $0.04$ 이고, 병동 A 를 고치면 $0.5\times 0.2^2=0.02$ 만큼 줄고, 병동 B 를 고치면 다시 $0.02$ 줄어 $0$ 이 된다.

실제로는 $\mathcal D$ 대신 표본을 쓰고, 고친 값을 격자로 반올림해 값의 범위를 유한하게 유지한다. 2 단계는 집단 모임 $\mathcal C$ 안에서 예측기의 오차와 상관이 큰 집합을 찾는 일이고, 이 탐색이 가능하면 표본 수와 시간이 $1/\alpha$ 와 $\mathcal C$ 의 크기를 재는 양의 다항식이다[^1].

## 판별 불가능성

$\mathcal C$ 에 대해 다중 보정된 $f$ 에서 결과를 $\tilde y\sim\mathrm{Bernoulli}(f(x))$ 로 뽑으면, 쌍 $(x,\tilde y)$ 와 실제 쌍 $(x,y)$ 는 $x\in S$ 이고 $f(x)=v$ 일 때의 결과의 평균을 재는 검정으로는 $\alpha$ 이상 구별되지 않는다. 거꾸로 이런 검정으로 구별되지 않으면 다중 보정이다. 이 동치를 **결과 판별 불가능성(outcome indistinguishability)** 이라 한다[^2].

## 여러 손실에 대한 최적성

$\mathcal C$ 를 가설들의 수준집합을 포함하도록 넓게 잡고 다중 보정된 $f$ 를 만들면, 볼록이고 Lipschitz 인 어느 손실 $\ell$ 에 대해서도 $f(x)$ 를 그 손실에 맞게 한 번 변환한 예측이 그 가설 모임의 최선과 거의 같은 손실을 갖는다[^3]. 손실마다 따로 학습하지 않고 예측기 하나로 모든 손실에 대응하므로 이런 예측기를 **전능 예측기(omnipredictor)** 라 한다.

## 순차 판본

결과가 적대적으로 정해지는 순차 예보에서도, 보정된 예보의 Foster–Vohra 정리를 증명한 [Blackwell 접근 가능성 정리](blackwell-approachability.md)의 방법으로 유한한 집단 모임에 대한 다중 보정을 얻는다. 목표 집합의 차원이 집단 수와 격자 크기의 곱이 된다.

# 활용

- 공정성 감사. 의료와 대출의 위험 점수가 인종, 성별, 나이와 이들의 교집합처럼 계산 가능한 모든 하위 집단에서 보정되었는지를 이 부등식으로 검사하고, 어긋난 집단을 고치기 알고리즘으로 바로잡는다.
- [적정 점수 규칙](proper-scoring-rules.md)과 Brier 점수. 고치기 알고리즘의 각 단계는 제곱 손실, 곧 Brier 점수를 줄이므로, 다중 보정을 맞추는 동안 예측기의 정확도가 나빠지지 않는다.
- [AdaBoost](adaboost.md)와 견주기. 오차와 상관이 큰 집합을 찾아 그 위에서 예측기를 고치는 절차는 약한 학습기를 되풀이해 부르는 부스팅과 같은 꼴이고, 다중 보정은 부스팅의 한 형태로 분석된다.

[^1]: Ú. Hébert-Johnson, M. P. Kim, O. Reingold, G. N. Rothblum, "Multicalibration: calibration for the (computationally-identifiable) masses", Proceedings of the 35th International Conference on Machine Learning, PMLR 80 (2018), 1939–1948
[^2]: C. Dwork, M. P. Kim, O. Reingold, G. N. Rothblum, G. Yona, "Outcome indistinguishability", Proceedings of the 53rd Annual ACM Symposium on Theory of Computing (2021), 1095–1108
[^3]: P. Gopalan, A. T. Kalai, O. Reingold, V. Sharan, U. Wieder, "Omnipredictors", 13th Innovations in Theoretical Computer Science Conference, LIPIcs 215 (2022), 79:1–79:21

# 연관 문서

## 선수지식

- [보정된 예보](calibrated-forecasting.md)

## 더 알아보기

아직 연결한 문서가 없다.

#machine_learning #statistics #probability
