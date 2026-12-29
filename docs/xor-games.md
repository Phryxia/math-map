# XOR 놀이

# 개요

**XOR 놀이(XOR game)** 는 심판이 두 사람에게 따로 질문을 보내고, 두 사람이 서로 연락하지 않고 $\pm 1$ 하나씩 답하며, 두 답의 곱과 질문의 짝으로 승패가 정해지는 놀이다. 답을 $0,1$ 로 적으면 두 답의 곱은 배타적 논리합(exclusive or, XOR)이 된다. [Bell 부등식](bell-inequality.md)의 CHSH(Clauser–Horne–Shimony–Holt) 놀이가 그 예이고, 미리 짠 답으로는 $3/4$, 얽힌 큐비트를 나눠 가지면 $0.85$ 정도의 확률로 이긴다.

얽힘이 이길 확률을 얼마나 올리는지는 놀이 행렬의 고전 편향과 양자 편향의 비로 재고, 이 비는 [Grothendieck 부등식](grothendieck-inequality.md)의 상수를 넘지 않는다.

# 직관

CHSH 놀이를 $\pm 1$ 로 다시 적는다. 앨리스는 질문 $s\in\lbrace 0,1\rbrace$, 밥은 질문 $t\in\lbrace 0,1\rbrace$ 를 고르게 받고, 두 답 $a_s,b_t\in\lbrace -1,1\rbrace$ 의 곱이 $(-1)^{st}$ 이면 이긴다. 이길 확률에서 질 확률을 뺀 값은 다음과 같다.

$$
\frac14\sum_{s,t}(-1)^{st}a_sb_t=\frac14\bigl(a_0(b_0+b_1)+a_1(b_0-b_1)\bigr)
$$

$b_0+b_1$ 과 $b_0-b_1$ 가운데 하나는 $0$ 이고 다른 하나는 $\pm 2$ 이므로 이 값은 $1/2$ 이하다. 이길 확률은 $(1+1/2)/2=3/4$ 이하다.

얽힌 상태를 나눠 가지면 답의 곱의 기댓값 $\mathbb E\lbrack a_sb_t\rbrack$ 가 질문마다 정한 실 단위벡터 $x_s$, $y_t$ 의 내적 $\langle x_s,y_t\rangle$ 가 된다. 이 벡터는 성질 절의 Tsirelson 정리가 준다. Bell 부등식 문서의 측정이 평면의 단위벡터 넷을 주고 내적이 모두 $\pm 1/\sqrt 2$ 여서, 위 값이 $\sqrt 2/2$ 로 오르고 이길 확률은 $(1+\sqrt 2/2)/2\approx 0.854$ 가 된다.

부호 $a_s,b_t$ 를 단위벡터로 바꾸는 이 계산은 Grothendieck 부등식 문서의 직관 절 행렬을 $4$ 로 나눈 것에 대한 계산과 같다.

# 정의

## XOR 놀이와 고전 값

XOR 놀이는 유한 질문 집합 $S,T$, $S\times T$ 위의 확률분포 $\pi$, 부호 함수 $c:S\times T\to\lbrace -1,1\rbrace$ 로 정해진다. 심판이 $(s,t)$ 를 $\pi$ 로 뽑아 $s$ 를 앨리스에게, $t$ 를 밥에게 보내고, 답 $a(s),b(t)\in\lbrace -1,1\rbrace$ 이 $a(s)b(t)=c(s,t)$ 를 만족하면 두 사람이 이긴다.

$A\_{st}=\pi(s,t)c(s,t)$ 로 두면 이길 확률은 $\frac12(1+\sum A\_{st}a(s)b(t))$ 다. 두 사람이 고를 수 있는 모든 답에 대해 $\sum A\_{st}a(s)b(t)$ 의 최댓값을 **고전 편향(classical bias)** $\beta(G)$ 라 한다. 공유한 무작위 값으로 답을 섞어도 기댓값은 결정적 답들의 평균이므로 $\beta$ 를 넘지 않는다. CHSH 놀이에서 $\beta=1/2$ 다.

## 양자 전략과 양자 값

양자 전략은 두 사람이 나눠 가진 단위벡터 상태 $\vert\psi\rangle\in\mathbb C^d\otimes\mathbb C^d$ 와, 질문마다 고윳값이 $\pm 1$ 인 Hermite 행렬 $P_s$, $Q_t$ 다. 놀이 행렬 $A$ 와 헷갈리지 않게 관측량은 $P$, $Q$ 로 적는다. 답의 곱의 기댓값은 $\langle\psi\vert P_s\otimes Q_t\vert\psi\rangle$ 이다. 모든 $d$ 와 양자 전략에 대해 다음 값의 상한을 **양자 편향(quantum bias)** $\beta^\ast(G)$ 라 한다.

$$
\sum_{s,t}A\_{st}\langle\psi\vert P_s\otimes Q_t\vert\psi\rangle
$$

# 성질

## Tsirelson 정리

정리(Tsirelson)[^1]. 수의 배열 $(E\_{st})$ 가 어떤 양자 전략의 $\langle\psi\vert P_s\otimes Q_t\vert\psi\rangle$ 일 필요충분조건은 $\mathbb R^{\vert S\vert+\vert T\vert}$ 의 단위벡터 $x_s,y_t$ 가 있어 $E\_{st}=\langle x_s,y_t\rangle$ 인 것이다.

증명의 요지. 양자 전략이 주어지면 $x_s=(P_s\otimes I)\vert\psi\rangle$, $y_t=(I\otimes Q_t)\vert\psi\rangle$ 은 단위벡터이고 내적이 $E\_{st}$ 다. 이 내적은 실수이므로 복소 벡터를 실부와 허부로 나눠 실 벡터로 바꾼다. 그 벡터 $\vert S\vert+\vert T\vert$ 개가 펼치는 부분공간은 차원이 $\vert S\vert+\vert T\vert$ 이하이므로, 그 공간의 정규직교 기저로 좌표를 잡으면 $\mathbb R^{\vert S\vert+\vert T\vert}$ 의 벡터가 된다.

반대로 실 단위벡터가 $\mathbb R^r$ 에 있으면, 서로 반교환하고 제곱이 $I$ 인 실 대칭행렬 $\Gamma_1,\dots,\Gamma_r$ 를 잡는다. Pauli 행렬 $X$, $Z$ 로 $\Gamma_k=Z^{\otimes(k-1)}\otimes X\otimes I^{\otimes(r-k)}$ 를 두면 된다. $P_s=\sum_kx\_{s,k}\Gamma_k$, $Q_t=\sum_ky\_{t,k}\Gamma_k$ 로 두면 반교환에서 $P_s^2=\Vert x_s\Vert^2I=I$ 다. 최대 얽힘 상태 $\vert\psi\rangle=d^{-1/2}\sum_i\vert ii\rangle$ 에서 기댓값은 $\mathrm{tr}(P_s^{\mathsf T}Q_t)/d$ 이고, $P_s$ 가 실 대칭이라 $P_s^{\mathsf T}=P_s$ 이므로 $\mathrm{tr}(P_sQ_t)/d=\langle x_s,y_t\rangle$ 이다.

## 양자 값의 계산

Tsirelson 정리에 따라 다음이 성립한다.

$$
\beta^\ast(G)=\max_{\Vert x_s\Vert=\Vert y_t\Vert=1}\sum_{s,t}A\_{st}\langle x_s,y_t\rangle
$$

이 값은 [반정부호 계획법](semidefinite-programming.md)의 최적값이므로 다항시간에 원하는 정밀도로 계산된다[^2]. 고전 편향 $\beta(G)$ 는 행렬 $A$ 의 $\Vert A\Vert\_{\infty\to 1}$ 이고, 그 계산은 [최대 절단](max-cut.md)을 포함하는 NP(nondeterministic polynomial time)-어려운 문제다.

## 고전 값과 양자 값의 비

정리. 모든 XOR 놀이에서 $\beta^\ast(G)\le K_G\thinspace\beta(G)$ 이고, 모든 XOR 놀이에 대해 비 $\beta^\ast/\beta$ 의 상한은 정확히 $K_G$ 다[^1]. 벡터가 실벡터이므로 여기서 $K_G$ 는 실 Grothendieck 상수다.

$\sum_{s,t}\vert A\_{st}\vert=1$ 인 실수 행렬은 모두 $\pi(s,t)=\vert A\_{st}\vert$, $c(s,t)=\mathrm{sign}A\_{st}$ 인 XOR 놀이에서 나온다. $A\_{st}=0$ 인 칸은 $\pi(s,t)=0$ 이므로 $c(s,t)$ 는 아무 값이어도 된다. 그래서 비의 상한은 Grothendieck 상수와 같다. 얽힘은 이길 확률에서 질 확률을 뺀 값을 많아야 $K_G\lt 1.79$ 배로 늘린다.

## 병렬 반복

놀이 $G$ 를 $n$ 번 동시에 하고 $n$ 개 답의 곱으로 승패를 정하는 놀이를 $G^{\otimes n}$ 이라 하면 $\beta^\ast(G^{\otimes n})=\beta^\ast(G)^n$ 이다[^3]. 반정부호 계획의 쌍대해를 텐서곱으로 이어 붙이면 상한이, 벡터를 텐서곱으로 이어 붙이면 하한이 나온다.

# 활용

- Bell 실험. CHSH 놀이의 이길 확률이 $3/4$ 를 넘는 것을 관측해 국소 숨은 변수 모형을 배제한다. Tsirelson 정리는 양자역학이 허용하는 최대 위반을 반정부호 계획으로 계산한다.
- 얽힌 증명자의 [대화형 증명](interactive-proofs.md). 검증자가 얽힘을 공유한 두 증명자에게 질문하고 두 답의 XOR 만 보는 증명 체계는 양자 값이 반정부호 계획으로 계산되므로 지수시간 안에서 판정된다[^2].
- 장치 독립 암호. CHSH 놀이의 이길 확률이 $0.854$ 에 가까우면 각 장치 안의 국소 등거리 변환을 빼면 두 장치가 최대 얽힘 상태와 위의 측정을 쓰고 있음이 강제되고, 이것이 [양자 키 분배](quantum-key-distribution.md)에서 장치를 믿지 않는 안전성 증명에 쓰인다.

[^1]: B. S. Tsirelson, "Quantum analogues of the Bell inequalities. The case of two spatially separated domains", Journal of Soviet Mathematics 36 (1987), 557–570.
[^2]: R. Cleve, P. Høyer, B. Toner, J. Watrous, "Consequences and limits of nonlocal strategies", Proceedings of the 19th IEEE Conference on Computational Complexity (2004), 236–249.
[^3]: R. Cleve, W. Slofstra, F. Unger, S. Upadhyay, "Perfect parallel repetition theorem for quantum XOR proof systems", Computational Complexity 17 (2008), 282–299.

# 연관 문서

## 선수지식

- [Bell 부등식](bell-inequality.md)
- [Grothendieck 부등식](grothendieck-inequality.md)

## 더 알아보기

아직 연결한 문서가 없다.

#computation #functional_analysis #optimization #probability
