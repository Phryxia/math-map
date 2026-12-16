# 보정된 예보

# 개요

**보정된 예보(calibrated forecasting)** 는 확률로 내놓은 예보가 그 확률대로 맞아떨어지는 것, 곧 "비 올 확률 30%" 라고 말한 날들 가운데 실제로 비가 온 날이 30% 가까이 되는 것이다. 날씨가 어떤 규칙으로 바뀌는지 전혀 모르고, 심지어 날씨가 예보자를 골탕먹이려 바뀌어도 이것을 지킬 수 있는지가 문제다. 예보를 동전으로 섞어 내면 지킬 수 있고, [Blackwell 접근 가능성 정리](blackwell-approachability.md)가 그 예보 규칙을 준다.

# 직관

날마다 아침에 비 올 확률을 말하고, 저녁에 비가 왔는지 본다. 나중에 예보값마다 그 값을 말한 날들을 모아 실제로 비가 온 비율을 센다. 모든 예보값에서 이 비율이 예보값과 가까우면 예보가 보정되었다고 한다.

예보를 정해진 규칙으로 내면 날씨가 그 규칙을 알고 거스를 수 있다. 예보가 $1/2$ 미만인 날에는 비를 내리고 $1/2$ 이상인 날에는 비를 내리지 않는다. 그러면 $1/2$ 미만으로 말한 날은 전부 비가 왔고 $1/2$ 이상으로 말한 날은 전부 맑았다. 어느 예보값에서나 실제 비율과 예보값의 차이가 $1/2$ 이상이다.

예보를 날씨가 미리 알 수 있어서 막혔으니, 예보값을 동전으로 고른다. 예보값은 $0,0.1,\dots,1$ 열한 개 가운데서만 고르고, 비가 온 날은 $1$, 맑은 날은 $0$ 으로 적고, 예보값 $k/10$ 마다 그 값을 말한 날들의 이 수에서 $k/10$ 을 뺀 값을 더해 둔다. 이 열한 개의 합을 날 수로 나눈 값의 절댓값을 모두 더한 것이 작으면 보정된 것이다.

그날 비 올 확률 $q$ 를 미리 안다면 $q$ 에 가장 가까운 예보값 $k/10$ 을 말한다. 그러면 열한 개 가운데 $k$ 번째에만 기댓값 $q-k/10$ 이 더해지고, 그 크기는 $0.05$ 이하다. 날씨가 $q$ 를 어떻게 고르든 이렇게 응답할 수 있으므로, Blackwell 정리로 $q$ 를 모르고도 절댓값의 합을 결국 $0.05$ 이하로 만드는 동전 던지기 규칙이 있다.

# 정의

## 예보열

회 $t=1,2,\dots$ 마다 예보자가 예보 $f_t\in\lbrack 0,1\rbrack$ 를 내고, 그 뒤 결과 $y_t\in\lbrace 0,1\rbrace$ 가 밝혀진다. 예보자는 지난 기록을 보고 동전을 던져 $f_t$ 를 고를 수 있다. 결과를 정하는 쪽은 지난 기록과 예보자의 규칙을 다 알지만 그날 동전의 결과는 모른다.

## 보정 오차

예보값을 격자 $\lbrace 0,1/N,\dots,1\rbrace$ 에서만 고른다고 하자. $k=0,\dots,N$ 에 대해 다음 값을 둔다.

$$
e_T(k)=\frac1T\sum\Bigl(y_t-\frac kN\Bigr)
$$

합은 $t\le T$ 이고 $f_t=k/N$ 인 날 $t$ 에 걸친다. $e_T(k)$ 는 예보 $k/N$ 을 낸 날의 수를 $T$ 로 나눈 것에, 그 날들의 실제 비율과 $k/N$ 의 차이를 곱한 값이다. 다음 값을 **보정 오차(calibration error)** 라 한다.

$$
C_T=\sum\vert e_T(k)\vert
$$

합은 $k=0$ 부터 $N$ 까지 걸친다. 어떤 결과열에 대해서도 $\limsup_TC_T\le\varepsilon$ 이 거의 확실히 성립하면 예보 규칙이 **ε-보정되었다(ε-calibrated)** 고 한다.

직관 절의 정해진 규칙에서는 $1/2$ 미만의 $k$ 마다 $e_T(k)$ 가 $1-k/N$ 에 그 예보를 낸 날의 비율을 곱한 값이고, $1/2$ 이상의 $k$ 마다 $-k/N$ 에 비율을 곱한 값이다. 그래서 $C_T\ge 1/2$ 이다.

# 성질

## 결정적 예보의 불가능성

정리(Oakes, Dawid)[^1]. 지난 기록의 함수로 예보를 정하는 규칙은 어떤 것이든, 그 규칙에 대해 $C_T\ge 1/2$ 이 모든 $T$ 에서 성립하는 결과열이 있다.

직관 절의 결과열이 그것이다. 예보가 $1/2$ 미만이면 $y_t=1$, 아니면 $y_t=0$ 으로 둔다.

## Foster–Vohra 정리

정리(Foster–Vohra)[^2]. 모든 $\varepsilon\gt 0$ 에 대해 $\varepsilon$-보정된 무작위 예보 규칙이 존재한다. 격자 크기 $N$ 을 $\varepsilon$ 에 맞추어 고르면 다음 부등식이 성립한다.

$$
\mathbb E\thinspace C_T\le\frac1{2N}+2\sqrt{\frac{N+1}{T}}
$$

증명은 벡터 보수 게임을 세우는 데서 시작한다[^3]. 예보 $k/N$ 과 결과 $y$ 의 보수는 $k$ 번째 성분만 $y-k/N$ 이고 나머지가 $0$ 인 $N+1$ 차원 벡터다. 평균 보수는 벡터 $(e_T(0),\dots,e_T(N))$ 이다. 목표 집합은 성분의 절댓값의 합이 $1/(2N)$ 이하인 벡터들의 집합 $S$ 이고 볼록이다.

그러면 결과를 정하는 쪽이 $y=1$ 의 확률 $q$ 를 쓸 때, $q$ 에 가장 가까운 격자점을 예보해 기대 보수를 $S$ 에 넣는다. Blackwell 정리의 볼록 집합 특징짓기로 $S$ 는 접근 가능하고, Euclid 거리를 $\ell^1$ 거리로 바꾸는 데 $\sqrt{N+1}$ 배가 더 곱해진다.

격자를 점점 촘촘히 하며 단계마다 앞의 기록을 버리고 새로 시작하면, 모든 $\varepsilon$ 에 대해 동시에 $\varepsilon$-보정된 규칙을 얻는다[^2].

## 보정과 정확도

보정은 정확하다는 뜻이 아니다. 홀수 날에만 비가 오는 결과열에서 매일 $1/2$ 을 예보하면 보정되었고, 홀수 날 $1$ 과 짝수 날 $0$ 을 예보해도 보정되었다. 두 예보의 차이는 Brier 점수에서 드러난다. 예보값 $k/N$ 을 낸 날의 비율을 $\nu_k$, 그 날들의 실제 비율을 $\bar y_k$ 라 하면 다음 등식이 성립한다.

$$
\frac1T\sum(f_t-y_t)^2=\sum\nu_k\Bigl(\frac kN-\bar y_k\Bigr)^2+\sum\nu_k\bar y_k(1-\bar y_k)
$$

왼쪽 합은 $t=1$ 부터 $T$ 까지, 오른쪽 두 합은 $k=0$ 부터 $N$ 까지 걸친다. 예보값마다 $f_t-y_t=(k/N-\bar y_k)+(\bar y_k-y_t)$ 로 쪼개면 교차항의 합이 $0$ 이라 나온다. 첫 합은 보정 정도를 재고, 둘째 합은 예보가 날들을 얼마나 잘 가르는지를 잰다[^4]. 위의 두 예보는 첫 합이 둘 다 $0$ 이고 둘째 합이 $1/4$ 과 $0$ 이다. [적정 점수 규칙](proper-scoring-rules.md)인 Brier 점수를 줄이려면 두 항을 함께 줄여야 한다.

## 결정적 약한 보정

$k/N$ 과 같은 예보를 낸 날만 모으는 대신 예보값의 연속함수 $w$ 로 날들에 가중치를 줄 수 있다. $w(f_t)(y_t-f_t)$ 를 $t=1$ 부터 $T$ 까지 더해 $T$ 로 나눈 값이 $0$ 으로 가기를 요구하면, 결정적 규칙으로도 모든 연속함수 $w$ 에 대해 달성할 수 있다[^5]. 직관 절의 반례는 $1/2$ 에서 끊기는 가중치를 써서 만든 것이라 연속 가중치로는 만들 수 없다.

# 활용

- [상관균형](correlated-equilibrium.md). 반복 게임의 각 참가자가 상대들의 행동을 보정된 예보로 예측하고 그 예보에 최선으로 응답하면, 경험적 행동 분포가 상관균형 집합으로 간다[^6].
- 기상 예보 검증. 예보값별 실제 빈도를 그린 신뢰도 도표(reliability diagram)와 Brier 점수의 분해가 예보 기관의 확률 예보를 평가하는 표준 절차다.
- 분류기의 확률 보정. 신경망 분류기의 출력 확률이 실제 정답률과 어긋나는 정도를 이 문서의 보정 오차와 같은 꼴로 재고, 온도 조절(temperature scaling) 같은 사후 처리로 줄인다.
- [다중 보정](multicalibration.md)(multicalibration). 보정 조건을 예보값마다가 아니라 예보값과 집단의 쌍마다 요구해, 여러 하위 집단에서 동시에 보정된 예측기를 만든다.

[^1]: D. Oakes, "Self-calibrating priors do not exist", Journal of the American Statistical Association 80 (1985), 339; A. P. Dawid, "Comment: The impossibility of inductive inference", Journal of the American Statistical Association 80 (1985), 340–341
[^2]: D. P. Foster, R. V. Vohra, "Asymptotic calibration", Biometrika 85 (1998), 379–390, https://doi.org/10.1093/biomet/85.2.379
[^3]: D. P. Foster, "A proof of calibration via Blackwell's approachability theorem", Games and Economic Behavior 29 (1999), 73–78
[^4]: M. H. DeGroot, S. E. Fienberg, "The comparison and evaluation of forecasters", Journal of the Royal Statistical Society Series D (The Statistician) 32 (1983), 12–22
[^5]: S. M. Kakade, D. P. Foster, "Deterministic calibration and Nash equilibrium", Journal of Computer and System Sciences 74 (2008), 115–130
[^6]: D. P. Foster, R. V. Vohra, "Calibrated learning and correlated equilibrium", Games and Economic Behavior 21 (1997), 40–55

# 연관 문서

## 선수지식

- [Blackwell 접근 가능성 정리](blackwell-approachability.md)
- [적정 점수 규칙](proper-scoring-rules.md)

## 더 알아보기

- [다중 보정](multicalibration.md)

#statistics #probability #optimization #machine_learning
