# Owen 값

# 개요

**Owen 값(Owen value)** 은 참가자들이 미리 몇 개의 무리로 묶여 있는 협력 게임에서, 무리가 한 덩어리로 움직인다고 보고 나눈 [Shapley 값](shapley-value.md)이다. 의원 세 명 가운데 아무 둘이 찬성하면 법안이 통과되는 위원회에서 의원 $1$ 과 $2$ 는 같은 정당이어서 언제나 함께 투표한다. Shapley 값은 세 의원에게 $1/3$ 씩 영향력을 주지만, 두 의원이 함께 움직이면 의원 $3$ 의 표는 결과를 바꾸지 못한다.

Owen 값은 같은 무리의 참가자가 도착 순서에서 늘 붙어서 오는 순서만 평균해 이 사정을 반영한다.

# 직관

위원회 게임은 $v(S)=1$ ($\lvert S\rvert\ge 2$), 나머지 $0$ 이다. 여섯 가지 도착 순서 가운데 의원 $1$ 과 $2$ 가 붙어서 오는 것은 $1,2,3$, $2,1,3$, $3,1,2$, $3,2,1$ 의 넷이다.

의원 $3$ 이 늘린 가치를 센다. 앞의 두 순서에서는 이미 $1$ 과 $2$ 가 모여 $1$ 을 만든 뒤에 와서 $0$ 을 늘리고, 뒤의 두 순서에서는 처음에 와서 $0$ 을 늘린다. 의원 $3$ 의 몫은 $0$ 이다.

의원 $1$ 은 $1,2,3$ 과 $3,1,2$ 에서 $0$, $2,1,3$ 과 $3,2,1$ 에서 $1$ 을 늘려 평균이 $1/2$ 이고, 의원 $2$ 도 같다. 배분은 $(1/2,1/2,0)$ 이다. 정당을 무리 하나로 보고 무리 $\lbrace 1,2\rbrace$ 와 의원 $3$ 의 두 사람 게임을 풀면 무리가 $1$, 의원 $3$ 이 $0$ 을 받고, 무리의 몫 $1$ 을 두 의원이 반씩 나눈 것과 같다.

# 정의

Shapley 값 문서의 협력 게임 $(N,v)$ 을 둔다. $N$ 을 서로소인 공집합이 아닌 무리 $P_1,\dots,P_m$ 으로 나눈 것 $\mathcal P$ 를 **무리 구조(coalition structure, a priori unions)** 라 한다. 직관 절에서 $\mathcal P=\lbrace\lbrace 1,2\rbrace,\lbrace 3\rbrace\rbrace$ 이다.

## 붙어서 오는 순서

$N$ 의 순서 가운데 모든 무리 $P_k$ 의 원소가 연달아 나오는 것을 $\mathcal P$ 와 **맞는 순서** 라 한다. 맞는 순서는 무리들의 순서 $m!$ 가지와 각 무리 안의 순서 $\lvert P_k\rvert!$ 가지를 곱한 수만큼 있다.

## Owen 값

참가자 $i$ 의 **Owen 값** $\psi_i(v,\mathcal P)$ 는 $\mathcal P$ 와 맞는 순서를 고르게 하나 뽑았을 때 $i$ 가 늘린 가치 $v(S\cup\lbrace i\rbrace)-v(S)$ 의 평균이다[^1]. $S$ 는 그 순서에서 $i$ 앞에 온 참가자 전체다.

$i\in P_k$ 이고 $p_k=\lvert P_k\rvert$ 일 때 다음과 같이 적힌다. $Q_R$ 은 $R$ 에 속한 무리들의 합집합이다.

$$
\begin{aligned}
\psi_i(v,\mathcal P)=\sum_{R\subseteq M\setminus\lbrace k\rbrace}\ \sum_{T\subseteq P_k\setminus\lbrace i\rbrace}
&\frac{\lvert R\rvert!\thinspace(m-\lvert R\rvert-1)!}{m!}\cdot\frac{\lvert T\rvert!\thinspace(p_k-\lvert T\rvert-1)!}{p_k!}\cr
&\cdot\bigl(v(Q_R\cup T\cup\lbrace i\rbrace)-v(Q_R\cup T)\bigr)
\end{aligned}
$$

$M=\lbrace 1,\dots,m\rbrace$ 이다. 첫 분수는 $i$ 의 무리 앞에 정확히 $R$ 의 무리들이 오는 비율이고, 둘째 분수는 무리 안에서 $i$ 앞에 정확히 $T$ 가 오는 비율이다. 모든 무리가 한 사람이면, 또는 무리가 $N$ 하나이면 Shapley 값과 같다.

# 성질

## 몫 게임

무리를 한 참가자로 보는 게임 $v_{\mathcal P}(R)=v(Q_R)$ ($R\subseteq M$) 을 **몫 게임(quotient game)** 이라 한다. 각 무리가 받는 Owen 값의 합은 몫 게임의 Shapley 값이다.

$$
\sum_{i\in P_k}\psi_i(v,\mathcal P)=\varphi_k(v_{\mathcal P})
$$

맞는 순서에서 무리 $P_k$ 의 원소들이 늘린 가치를 더하면 $v(Q_R\cup P_k)-v(Q_R)$ 이다. 무리들의 순서는 $m!$ 가지가 고르게 나오므로 그 평균이 몫 게임의 Shapley 값이다. 직관 절에서 몫 게임의 Shapley 값은 무리 $\lbrace 1,2\rbrace$ 가 $1$, 의원 $3$ 이 $0$ 이다.

## 공리에 의한 특징

정리(Owen)[^1]. 다음 조건을 만족하는 규칙은 Owen 값 하나뿐이다.

- 효율성. 모든 참가자의 값을 더하면 $v(N)$ 이다.
- 무임 참가자. 모든 $S$ 에서 $v(S\cup\lbrace i\rbrace)=v(S)$ 이면 $i$ 의 값은 $0$.
- 가법성. 두 게임을 더한 게임의 값은 두 게임의 값을 더한 것이다.
- 무리 안의 대칭성. 같은 무리의 두 참가자가 $v$ 에서 대칭이면 값이 같다.
- 몫 게임의 대칭성. 두 무리가 몫 게임에서 대칭이면 무리의 값의 합이 같다.

증명은 Shapley 값의 유일성과 같이 만장일치 게임 $u_T$ 에서 값을 정하고 가법성으로 넓힌다. $u_T$ 에서는 $T$ 와 만나는 무리들이 몫 게임에서 대칭이어서 $1$ 을 똑같이 나누고, 각 무리의 몫을 그 무리 안의 $T$ 의 원소가 똑같이 나눈다.

## 무리를 만드는 이득

무리를 묶으면 Shapley 값에서 Owen 값으로 몫이 바뀐다. 직관 절에서 의원 $1$ 과 $2$ 는 정당을 만들어 $1/3$ 에서 $1/2$ 로 올랐고, 의원 $3$ 은 $1/3$ 에서 $0$ 으로 내려갔다. 의원 $3$ 이 의원 $1$ 이나 $2$ 와 정당을 만들면 같은 계산으로 그 정당의 두 의원이 $1/2$ 씩 받으므로, 다수결 게임에서는 두 사람 정당이 어느 쪽이든 만들어질 유인이 있다.

# 활용

- 정당과 투표 권력. 의원이 정당 단위로 투표하는 의회에서 정당 사이의 권력은 몫 게임으로, 정당 안의 몫은 무리 안의 순서로 나눈다. 정당 사이의 몫에 Shapley 값 대신 [Banzhaf 지수](banzhaf-index.md)를 쓰는 판본도 있다.
- 비용 분담. 공동 시설을 쓰는 회사들이 자회사 단위로 묶여 있을 때, 먼저 회사 사이에 비용을 나누고 회사 안에서 다시 나눈다. 몫 게임의 성질 덕분에 한 회사의 자회사들이 낸 몫을 더하면 회사 사이에서 그 회사가 맡은 몫과 같다.
- [Myerson 값](myerson-value.md)과의 대비. Myerson 값은 협력할 수 있는 상대를 그래프로 제한하고, Owen 값은 협력을 막지 않은 채 순서만 무리 단위로 제한한다.

[^1]: G. Owen, "Values of games with a priori unions", in R. Henn, O. Moeschlin (eds.), *Mathematical Economics and Game Theory*, Lecture Notes in Economics and Mathematical Systems 141, Springer (1977), 76–88.

# 연관 문서

## 선수지식

- [Shapley 값](shapley-value.md)

## 더 알아보기

아직 연결한 문서가 없다.

#optimization #combinatorics
