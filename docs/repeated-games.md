# 반복 게임

# 개요

**반복 게임(repeated game)** 은 같은 게임을 같은 참가자들이 여러 번 되풀이하고, 매번 앞선 회의 결과를 보고 다음 수를 정하는 게임이다. 두 가게가 매일 값을 정할 때 한 번만 보면 값을 내려 손님을 빼앗는 쪽이 이득이지만, 다음 날부터 상대도 값을 내리면 그날 얻은 것보다 잃는 것이 더 많을 수 있다. 반복 게임은 이런 보복의 가능성을 전략에 넣어, 한 번의 게임에서는 균형이 아닌 협력이 언제 균형으로 유지되는지를 계산한다.

# 직관

[Nash 균형](nash-equilibrium.md) 문서의 죄수의 딜레마에서 두 사람은 협력 C 와 배신 D 가운데 고르고, 이득은 둘 다 C 이면 $3,3$, 둘 다 D 이면 $1,1$, 한쪽만 D 이면 배신한 쪽이 $5$, 다른 쪽이 $0$ 이다. 한 번만 하면 상대가 무엇을 내든 D 가 낫고 유일한 균형은 $(D,D)$ 다.

이 게임을 정해진 횟수만큼 되풀이하면 [부분게임 완전 균형](subgame-perfect-equilibrium.md)의 역진 귀납으로 마지막 회부터 풀 수 있다. 마지막 회는 한 번의 게임과 같아 D 이고, 그 앞 회도 다음 회의 결과가 정해져 있으니 D 다. 모든 회에서 D 가 나온다.

끝나는 회가 정해져 있지 않으면 역진 귀납을 시작할 마지막 회가 없다. 다음 회의 이득을 지금의 $\delta$ 배로 쳐서($0\lt\delta\lt 1$) 다음 전략을 따져 본다. 처음에는 C 를 내고, 지금까지 둘 다 C 만 냈으면 C 를, 한 번이라도 D 가 나왔으면 그 뒤로 영원히 D 를 낸다.

둘 다 이 전략을 따르면 매회 $3$ 을 받는다. 한 사람이 어느 회에 D 로 바꾸면 그 회에 $5$ 를 받고 다음 회부터 $1$ 씩 받는다. 두 경우의 합은 다음과 같다.

$$
\begin{aligned}
\text{따를 때}&:\thinspace 3+3\delta+3\delta^2+\cdots=\frac{3}{1-\delta}\cr
\text{바꿀 때}&:\thinspace 5+\delta+\delta^2+\cdots=5+\frac{\delta}{1-\delta}
\end{aligned}
$$

앞의 것이 크거나 같은 조건을 풀면 $3\ge 5(1-\delta)+\delta$, 곧 $\delta\ge 1/2$ 다. 다음 회를 절반 이상으로 쳐 주면 협력이 유지된다.

# 정의

## 단계 게임과 역사

유한 전략형 게임 $G=(N,(A_i)\_{i\in N},(u_i)\_{i\in N})$ 를 **단계 게임(stage game)** 이라 한다. $A=\prod_i A_i$ 로 둔다. $t$ 회까지의 **역사(history)** 는 앞선 회들의 행동 조합의 열 $h^t=(a^0,\dots,a^{t-1})\in A^t$ 이고, 길이 $0$ 인 빈 역사도 포함한다.

직관 절의 예에서 $A_i=\lbrace C,D\rbrace$ 이고, 첫 두 회에 둘 다 C 를 낸 뒤 셋째 회에 사람 1 만 D 를 냈다면 넷째 회 앞의 역사는 $((C,C),(C,C),(D,C))$ 다.

## 할인된 무한 반복 게임

참가자 $i$ 의 순수전략은 모든 역사에 행동 하나를 주는 함수 $\sigma_i:\bigcup_{t\ge 0}A^t\to A_i$ 다. 전략 조합 $\sigma$ 는 행동 조합의 열 $a^0,a^1,\dots$ 를 정하고, **할인 인자(discount factor)** $\delta\in(0,1)$ 로 할인한 평균 이득을 다음으로 둔다.

$$
V_i(\sigma)=(1-\delta)\sum_{t=0}^{\infty}\delta^t u_i(a^t)
$$

앞의 $(1-\delta)$ 는 매회 같은 이득 $c$ 를 받으면 $V_i=c$ 가 되도록 맞춘 것이다. 이 게임을 $G^\infty(\delta)$ 로 쓴다.

직관 절의 전략을 **방아쇠 전략(grim trigger strategy)** 이라 한다. 역사가 $(C,C)$ 만으로 되어 있으면 C, 그렇지 않으면 D 를 주는 함수다. 둘 다 따르면 $V_i=3$ 이고, 한 사람이 첫 회에 D 로 바꾸면 그 사람의 값은 $(1-\delta)\cdot 5+\delta\cdot 1$ 이다.

## 부분게임과 균형

역사 $h$ 다음부터의 게임은 다시 $G^\infty(\delta)$ 이고, 전략 $\sigma_i$ 는 이 게임의 전략 $\sigma_i\vert_h(h')=\sigma_i(h,h')$ 를 준다. $\sigma$ 가 부분게임 완전 균형이라는 것은 모든 역사 $h$ 에 대해 $\sigma\vert_h$ 가 $G^\infty(\delta)$ 의 Nash 균형이라는 뜻이다.

방아쇠 전략에서 D 가 한 번 나온 역사 뒤의 $\sigma\vert_h$ 는 영원히 D 를 내는 조합이고, $(C,C)$ 만 나온 역사 뒤의 $\sigma\vert_h$ 는 처음의 방아쇠 전략과 같다.

## 최소최대 값

참가자 $i$ 의 **최소최대 값(minmax value)** 은 나머지 참가자들이 혼합전략 $\alpha\_{-i}$ 로 $i$ 를 가장 세게 누를 때 $i$ 가 최선으로 얻는 값이다.

$$
\underline{v}\_i=\min_{\alpha_{-i}}\max_{a_i\in A_i}u_i(a_i,\alpha_{-i})
$$

이득 벡터 $v$ 가 **가능(feasible)** 하다는 것은 $v$ 가 $\lbrace u(a):a\in A\rbrace$ 의 볼록 껍질에 든다는 것이고, **개인 합리적(individually rational)** 이라는 것은 모든 $i$ 에 대해 $v_i\gt\underline{v}\_i$ 라는 것이다. 죄수의 딜레마에서 상대가 D 를 내면 $i$ 의 최선이 $1$ 이므로 $\underline{v}\_i=1$ 이고, $(3,3)$ 은 가능하고 개인 합리적이다.

# 성질

## 한 번 이탈 원리

정리. $G^\infty(\delta)$ 에서 $\sigma$ 가 부분게임 완전 균형인 것은, 어느 역사에서든 한 참가자가 그 회의 행동 하나만 바꾸고 이후 $\sigma$ 를 따르는 것으로 그 역사 뒤의 값을 올리지 못하는 것과 동치다.

유한 게임의 한 번 이탈 원리에 극한 논증을 더한다. 무한히 많은 회에서 이탈해 값을 $\varepsilon$ 만큼 올린다면, $\delta^T$ 에 이득의 최대 차를 곱한 값이 $\varepsilon/2$ 보다 작은 $T$ 를 잡아 $T$ 회 뒤의 이탈을 버려도 $\varepsilon/2$ 이상 남는다. 남은 것은 유한 번의 이탈이므로 유한 게임의 논증으로 한 번 이탈이 이득을 올린다.

방아쇠 전략에 적용하면 검사할 역사는 두 종류다. $(C,C)$ 만 나온 역사에서 D 로 한 번 이탈하면 값이 $(1-\delta)5+\delta$ 이고 이것이 $3$ 이하인 조건이 $\delta\ge 1/2$ 다. D 가 나온 역사에서 C 로 한 번 이탈하면 그 회에 $0$ 을 받고 이후는 같으므로 이득이 줄어든다. 따라서 방아쇠 전략은 $\delta\ge 1/2$ 일 때 정확히 부분게임 완전 균형이다.

## 값의 하한과 단계 균형의 반복

정리. $G^\infty(\delta)$ 의 모든 Nash 균형에서 각 참가자의 값은 $\underline{v}\_i$ 이상이다. 단계 게임의 Nash 균형 $a^\ast$ 를 역사와 무관하게 매회 내는 조합은 모든 $\delta$ 에서 부분게임 완전 균형이다.

앞의 것은 $i$ 가 매회 상대의 그 회 행동에 대한 최선을 내면 매회 $\underline{v}\_i$ 이상을 받기 때문이다. 뒤의 것은 다음 회부터의 행동이 이탈과 무관하므로 한 번 이탈이 그 회의 이득만 바꾸고, 그 회에는 $a^\ast$ 가 단계 균형이기 때문이다.

## 포크 정리

단계 게임에서는 균형이 아닌 이득 벡터가 반복 게임의 부분게임 완전 균형의 값이 된다는 정리들을 **포크 정리(folk theorem)** 라 한다. 누가 처음 증명했는지 정해지지 않은 채 널리 알려져 이 이름이 붙었다.

정리(Friedman)[^1]. 단계 게임의 Nash 균형 $e$ 와 행동 조합 $a$ 가 모든 $i$ 에 대해 $u_i(a)\gt u_i(e)$ 를 만족하면, 다음 조건에서 $a$ 를 매회 내고 이탈이 나오면 영원히 $e$ 로 바꾸는 조합이 부분게임 완전 균형이다.

$$
\delta\ge\max_i\frac{d_i-u_i(a)}{d_i-u_i(e)},\qquad d_i=\max_{b_i\in A_i}u_i(b_i,a_{-i})
$$

$d_i$ 는 $a$ 에서 혼자 바꿔 그 회에 얻는 최대 이득이다. 한 번 이탈의 값 $(1-\delta)d_i+\delta u_i(e)$ 가 $u_i(a)$ 이하인 조건을 풀면 위 식이 나온다. 죄수의 딜레마에서는 $(5-3)/(5-1)=1/2$ 로 직관 절의 계산과 같다.

정리(Fudenberg–Maskin)[^2]. 가능한 이득 벡터의 집합이 $n$ 차원이면, 가능하고 개인 합리적인 모든 $v$ 에 대해 $\underline\delta\lt 1$ 이 존재해 $\delta\in(\underline\delta,1)$ 인 $G^\infty(\delta)$ 에 값이 $v$ 인 부분게임 완전 균형이 있다.

Friedman 의 정리는 단계 균형의 이득보다 큰 값만 주지만, 이 정리는 최소최대 값보다 큰 값을 모두 준다. 이탈자를 최소최대 값으로 정해진 회수만큼 누른 뒤, 누른 쪽이 손해를 본 것을 보상하는 단계로 넘어가는 전략으로 증명한다. 차원 조건은 이 보상을 이탈자에게는 주지 않고 나머지에게만 줄 수 있게 한다.

## 유한 반복

단계 게임의 Nash 균형이 하나뿐이면 $T$ 번 반복한 게임의 부분게임 완전 균형은 그 균형을 매회 내는 조합 하나뿐이다. 마지막 회에는 단계 균형만 나올 수 있고, 그 결과가 역사와 무관하므로 바로 앞 회도 단계 게임과 같아진다. 단계 게임에 이득이 다른 Nash 균형이 둘 이상 있으면, 끝 무렵에 어느 균형을 낼지를 앞선 회의 행동에 따라 정해 협력을 유지할 수 있다[^3].

# 활용

- 담합의 유지. $n$ 개 회사가 같은 물건의 값을 정하고 가장 싼 쪽이 시장을 다 가져가는 [Bertrand 경쟁](bertrand-competition.md)에서, 독점 이윤 $\pi$ 를 나눠 갖는 높은 값이 유지되는 조건을 위 포크 정리로 계산한다. 값을 조금 내리면 그 회에 $\pi$ 를 다 가져가고 그 뒤로 이윤이 $0$ 이므로 $\pi/n\ge(1-\delta)\pi$, 곧 $\delta\ge 1-1/n$ 이다. 회사가 많을수록 담합이 유지되기 어렵다.
- 학습과 후회. 매회 상대의 행동을 보고 전략을 고치는 [곱셈 가중치 절차](multiplicative-weights.md)는 반복 게임에서 회당 평균 외부 후회를 $0$ 으로 보내고, 모든 참가자가 이 절차를 쓰면 행동 조합의 경험적 분포가 [상관균형](correlated-equilibrium.md)을 넓힌 조상관균형(coarse correlated equilibrium)으로 간다.

[^1]: J. W. Friedman, "A non-cooperative equilibrium for supergames", Review of Economic Studies 38 (1971), 1–12, https://doi.org/10.2307/2296617
[^2]: D. Fudenberg, E. Maskin, "The folk theorem in repeated games with discounting or with incomplete information", Econometrica 54 (1986), 533–554, https://doi.org/10.2307/1911307
[^3]: J.-P. Benoît, V. Krishna, "Finitely repeated games", Econometrica 53 (1985), 905–922, https://doi.org/10.2307/1911020

# 연관 문서

## 선수지식

- [부분게임 완전 균형](subgame-perfect-equilibrium.md)

## 더 알아보기

아직 연결한 문서가 없다.

#optimization #analysis
